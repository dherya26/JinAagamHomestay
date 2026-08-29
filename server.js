const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const {
  homestays: mockHomestays,
  queries: mockQueries,
  feedback: mockFeedback,
  bookings: mockBookings,
  availability: mockAvailability,
} = require('./mockData');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/homestay';
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:3000';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
let databaseConnected = false;
let useMockDatabase = false;

// Middleware
app.use(cors({ origin: CORS_ORIGIN, credentials: true }));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Basic entry points so the server root does not return Cannot GET /
app.get('/', (req, res) => {
  res.json({
    status: 'Homestay backend is running',
    health: '/api/health',
    homestays: '/api/homestays',
    bookings: '/api/bookings',
    availability: '/api/availability?homestayId=<id>',
    queries: '/api/queries',
    feedback: '/api/feedback',
  });
});

app.get('/api', (req, res) => {
  res.json({
    status: 'API is running',
    health: '/api/health',
    database: databaseConnected ? 'connected' : (useMockDatabase ? 'mock' : 'disconnected'),
  });
});

// MongoDB Connection
async function connectToDatabase() {
  try {
    await mongoose.connect(MONGODB_URI);
    databaseConnected = true;
    useMockDatabase = false;
    console.log('MongoDB connected successfully');
  } catch (err) {
    databaseConnected = false;
    useMockDatabase = true;
    console.warn('MongoDB unavailable, running in mock mode.');
    console.warn('- Check your Atlas password in .env');
    console.warn('- Add your current IP to Atlas Network Access');
    console.warn('- Verify the database user has access to the cluster');
    console.warn(err.message);
  }
}

mongoose.connection.on('disconnected', () => {
  databaseConnected = false;
  console.warn('MongoDB disconnected');
});

function getHomestayStore() {
  return useMockDatabase ? mockHomestays : Homestay;
}

function getQueryStore() {
  return useMockDatabase ? mockQueries : Query;
}

function getFeedbackStore() {
  return useMockDatabase ? mockFeedback : Feedback;
}

function getBookingStore() {
  return useMockDatabase ? mockBookings : Booking;
}

function getAvailabilityStore() {
  return useMockDatabase ? mockAvailability : Availability;
}

function createMockId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function sortBySubmittedAtDesc(left, right) {
  return new Date(right.submittedAt) - new Date(left.submittedAt);
}

function toObjectIdIfValid(id) {
  if (!id || !mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }
  return new mongoose.Types.ObjectId(id);
}

function normalizeDateRange(checkInDate, checkOutDate) {
  const start = new Date(checkInDate);
  const end = new Date(checkOutDate);

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return [];
  }

  const dates = [];
  const cursor = new Date(start);
  cursor.setHours(0, 0, 0, 0);
  end.setHours(0, 0, 0, 0);

  while (cursor < end) {
    dates.push(cursor.toISOString().slice(0, 10));
    cursor.setDate(cursor.getDate() + 1);
  }

  return dates;
}

function normalizeDateString(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return null;
  }
  date.setHours(0, 0, 0, 0);
  return date.toISOString().slice(0, 10);
}

function listFutureDates(days = 30) {
  const horizon = Number.isFinite(Number(days)) ? Number(days) : 30;
  const safeDays = Math.max(1, Math.min(120, horizon));
  const start = new Date();
  start.setHours(0, 0, 0, 0);

  return Array.from({ length: safeDays }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    return date.toISOString().slice(0, 10);
  });
}

function readAdminPassword(req) {
  return req.body?.password || req.headers['x-admin-password'] || req.query?.password || '';
}

function isAdminAuthorized(req) {
  return readAdminPassword(req) === ADMIN_PASSWORD;
}

function requireAdmin(req, res, next) {
  if (!isAdminAuthorized(req)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  return next();
}

function ensureMockAvailabilityRows(homestayId, dates) {
  const rows = [];
  dates.forEach((date) => {
    let record = mockAvailability.find(item => item.homestayId === homestayId && item.date === date);
    if (!record) {
      const homestay = mockHomestays.find(item => item._id === homestayId);
      record = {
        homestayId,
        date,
        isAvailable: Boolean(homestay?.availability?.includes(date)),
        updatedAt: new Date().toISOString(),
      };
      mockAvailability.push(record);
    }
    rows.push(record);
  });
  return rows;
}

function createMailer() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    return null;
  }

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
}

async function notifyOwnerAboutBooking(bookingPayload, owner, homestay) {
  if (!owner || !owner.email) {
    return { sent: false, reason: 'Owner email missing' };
  }

  const mailer = createMailer();
  if (!mailer) {
    return { sent: false, reason: 'SMTP configuration missing' };
  }

  const text = [
    `New booking request received for ${homestay.name}`,
    `Guest name: ${bookingPayload.name}`,
    `Guest email: ${bookingPayload.email}`,
    `Guest phone: ${bookingPayload.phone || 'Not provided'}`,
    `Check-in: ${bookingPayload.checkInDate}`,
    `Check-out: ${bookingPayload.checkOutDate}`,
    `Guests: ${bookingPayload.guestCount}`,
    `Nights: ${bookingPayload.nights}`,
    `Message: ${bookingPayload.message || 'No message provided'}`,
    `Submitted at: ${new Date(bookingPayload.submittedAt).toISOString()}`,
  ].join('\n');

  await mailer.sendMail({
    from: process.env.SMTP_USER,
    to: owner.email,
    subject: `New booking request for ${homestay.name}`,
    text,
  });

  return { sent: true };
}

async function notifyGuestAboutBooking(bookingPayload, homestay) {
  if (!bookingPayload?.email) {
    return { sent: false, reason: 'Guest email missing' };
  }

  const mailer = createMailer();
  if (!mailer) {
    return { sent: false, reason: 'SMTP configuration missing' };
  }

  const text = [
    `Hi ${bookingPayload.name},`,
    '',
    `Your booking request for ${homestay.name} has been received successfully.`,
    `Check-in: ${bookingPayload.checkInDate}`,
    `Check-out: ${bookingPayload.checkOutDate}`,
    `Guests: ${bookingPayload.guestCount}`,
    `Phone: ${bookingPayload.phone}`,
    '',
    'Someone from JinAagam HomeStay will contact you shortly for confirmation.',
    '',
    'Thank you,',
    'JinAagam HomeStay Team',
  ].join('\n');

  await mailer.sendMail({
    from: process.env.SMTP_USER,
    to: bookingPayload.email,
    subject: `Booking request received - ${homestay.name}`,
    text,
  });

  return { sent: true };
}

async function sendBookingNotifications(bookingPayload, homestay) {
  let ownerNotification = { sent: false, reason: 'Owner email missing' };
  let guestNotification = { sent: false, reason: 'Guest email missing' };

  try {
    ownerNotification = await notifyOwnerAboutBooking(bookingPayload, homestay.owner, homestay);
  } catch (mailError) {
    console.error('Owner booking notification failed:', mailError);
    ownerNotification = { sent: false, reason: mailError.message };
  }

  try {
    guestNotification = await notifyGuestAboutBooking(bookingPayload, homestay);
  } catch (mailError) {
    console.error('Guest booking notification failed:', mailError);
    guestNotification = { sent: false, reason: mailError.message };
  }

  return { ownerNotification, guestNotification };
}

async function processBookingNotifications(savedBooking, bookingPayload, homestay, persistBooking) {
  const notifications = await sendBookingNotifications(bookingPayload, homestay);
  savedBooking.notifiedOwner = Boolean(notifications.ownerNotification.sent);
  savedBooking.guestNotified = Boolean(notifications.guestNotification.sent);

  console.log('Booking notification status:', {
    bookingId: savedBooking._id,
    ownerNotification: notifications.ownerNotification,
    guestNotification: notifications.guestNotification,
  });

  if (typeof persistBooking === 'function') {
    await persistBooking(savedBooking, notifications);
  }

  return notifications;
}

const Homestay = require('./Homestay');
const Query = require('./Query');
const Feedback = require('./Feedback');
const Booking = require('./Booking');
const Availability = require('./Availability');

// ==================== API ROUTES ====================

// 0. ADMIN VERIFY
app.post('/api/admin/verify', (req, res) => {
  if (!isAdminAuthorized(req)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  return res.json({ success: true });
});

// 1. GET ALL HOMESTAYS
app.get('/api/homestays', async (req, res) => {
  try {
    const store = getHomestayStore();
    const homestays = useMockDatabase ? store : await store.find();
    res.json(homestays);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2. GET SINGLE HOMESTAY BY ID
app.get('/api/homestays/:id', async (req, res) => {
  try {
    const store = getHomestayStore();
    const homestay = useMockDatabase ? store.find(item => item._id === req.params.id) : await store.findById(req.params.id);
    if (!homestay) {
      return res.status(404).json({ error: 'Homestay not found' });
    }
    res.json(homestay);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2A. GET AVAILABILITY (public)
async function handleGetAvailability(req, res) {
  try {
    const { homestayId } = req.query;
    const days = req.query.days || 30;

    if (!homestayId) {
      return res.status(400).json({ error: 'homestayId is required' });
    }

    const homestayStore = getHomestayStore();
    const normalizedHomestayId = toObjectIdIfValid(homestayId);
    const homestay = useMockDatabase
      ? homestayStore.find(item => item._id === homestayId)
      : normalizedHomestayId
        ? await homestayStore.findById(normalizedHomestayId)
        : null;

    if (!homestay) {
      return res.status(404).json({ error: 'Homestay not found' });
    }

    const dates = listFutureDates(days);

    if (useMockDatabase) {
      const bookedDates = new Set();
      const homestayBookings = mockBookings.filter(b => b.homestayId === homestayId);
      homestayBookings.forEach(booking => {
        const checkIn = new Date(booking.checkInDate);
        const checkOut = new Date(booking.checkOutDate);
        checkIn.setHours(0, 0, 0, 0);
        checkOut.setHours(0, 0, 0, 0);
        const cursor = new Date(checkIn);
        while (cursor < checkOut) {
          bookedDates.add(cursor.toISOString().slice(0, 10));
          cursor.setDate(cursor.getDate() + 1);
        }
      });
      const rows = dates.map((date) => ({
        homestayId: homestayId,
        date,
        isAvailable: !bookedDates.has(date),
        updatedAt: new Date().toISOString(),
      }));
      return res.json({ data: rows });
    }

    const availabilityStore = getAvailabilityStore();
    const records = await availabilityStore.find({
      homestayId: normalizedHomestayId,
      date: { $in: dates },
    });

    const recordByDate = new Map(records.map(item => [item.date, item]));
    const fallbackDates = Array.isArray(homestay.availability) ? homestay.availability : [];
    const payload = dates.map((date) => {
      const matched = recordByDate.get(date);
      return {
        homestayId,
        date,
        isAvailable: matched ? Boolean(matched.isAvailable) : fallbackDates.includes(date),
      };
    });

    res.json({ data: payload });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

app.get('/api/availability', handleGetAvailability);
app.get('/availability', handleGetAvailability);

// 2B. ADMIN UPDATE AVAILABILITY
async function handleUpdateAvailability(req, res) {
  try {
    if (!isAdminAuthorized(req)) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const { homestayId, updates } = req.body;

    if (!homestayId || !Array.isArray(updates) || updates.length === 0) {
      return res.status(400).json({ error: 'homestayId and updates[] are required' });
    }

    const normalizedHomestayId = toObjectIdIfValid(homestayId);
    if (!useMockDatabase && !normalizedHomestayId) {
      return res.status(400).json({ error: 'Invalid homestayId' });
    }

    const parsedUpdates = updates
      .map(item => ({
        date: normalizeDateString(item.date),
        isAvailable: Boolean(item.isAvailable),
      }))
      .filter(item => item.date);

    if (parsedUpdates.length === 0) {
      return res.status(400).json({ error: 'No valid dates provided in updates' });
    }

    if (useMockDatabase) {
      parsedUpdates.forEach((update) => {
        const existing = mockAvailability.find(
          item => item.homestayId === homestayId && item.date === update.date
        );

        if (existing) {
          existing.isAvailable = update.isAvailable;
          existing.updatedAt = new Date().toISOString();
        } else {
          mockAvailability.push({
            homestayId,
            date: update.date,
            isAvailable: update.isAvailable,
            updatedAt: new Date().toISOString(),
          });
        }
      });

      const homeIndex = mockHomestays.findIndex(item => item._id === homestayId);
      if (homeIndex !== -1) {
        const availableDates = mockAvailability
          .filter(item => item.homestayId === homestayId && item.isAvailable)
          .map(item => item.date)
          .sort();

        mockHomestays[homeIndex].availability = availableDates;
        mockHomestays[homeIndex].updatedAt = new Date().toISOString();
      }

      const updatedRows = mockAvailability
        .filter(item => item.homestayId === homestayId)
        .sort((left, right) => left.date.localeCompare(right.date));

      return res.json({ success: true, data: updatedRows });
    }

    const availabilityStore = getAvailabilityStore();
    await Promise.all(parsedUpdates.map(update => availabilityStore.findOneAndUpdate(
      { homestayId: normalizedHomestayId, date: update.date },
      { $set: { isAvailable: update.isAvailable, updatedAt: new Date() } },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    )));

    const availableDates = await availabilityStore.find({ homestayId: normalizedHomestayId, isAvailable: true });
    await Homestay.findByIdAndUpdate(normalizedHomestayId, {
      availability: availableDates.map(item => item.date).sort(),
      updatedAt: new Date(),
    });

    const updatedRows = await availabilityStore
      .find({ homestayId: normalizedHomestayId })
      .sort({ date: 1 });

    res.json({ success: true, data: updatedRows });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

app.post('/api/availability/update', handleUpdateAvailability);
app.post('/availability/update', handleUpdateAvailability);

// 3. CREATE NEW QUERY
app.post('/api/queries', async (req, res) => {
  try {
    const { name, email, message, homestayId } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    if (useMockDatabase) {
      const savedQuery = {
        _id: createMockId('query'),
        name,
        email,
        message,
        homestayId: homestayId || null,
        status: 'pending',
        response: null,
        submittedAt: new Date().toISOString(),
        answeredAt: null,
      };
      mockQueries.push(savedQuery);
      return res.status(201).json({ success: true, data: savedQuery });
    }

    const normalizedHomestayId = toObjectIdIfValid(homestayId);

    const newQuery = new Query({
      name,
      email,
      message,
      homestayId: normalizedHomestayId,
      submittedAt: new Date(),
    });

    const savedQuery = await newQuery.save();
    res.status(201).json({ success: true, data: savedQuery });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 4. GET ALL QUERIES (Admin)
app.get('/api/queries', async (req, res) => {
  try {
    const store = getQueryStore();
    const queries = useMockDatabase ? [...store].sort(sortBySubmittedAtDesc) : await store.find().sort({ submittedAt: -1 });
    res.json(queries);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 5. GET QUERIES BY HOMESTAY ID
app.get('/api/queries/homestay/:homestayId', async (req, res) => {
  try {
    const store = getQueryStore();
    const homestayObjectId = toObjectIdIfValid(req.params.homestayId);

    if (!useMockDatabase && !homestayObjectId) {
      return res.json([]);
    }

    const queries = useMockDatabase
      ? store.filter(item => item.homestayId === req.params.homestayId).sort(sortBySubmittedAtDesc)
      : await store.find({ homestayId: homestayObjectId }).sort({ submittedAt: -1 });
    res.json(queries);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 6. CREATE NEW FEEDBACK
app.post('/api/feedback', async (req, res) => {
  try {
    const { name, email, rating, feedback, homestayId } = req.body;

    if (!name || !email || rating === undefined || rating === null || !feedback) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const numericRating = Number(rating);

    if (!Number.isFinite(numericRating) || numericRating < 1 || numericRating > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }

    if (useMockDatabase) {
      const savedFeedback = {
        _id: createMockId('feedback'),
        name,
        email,
        rating: numericRating,
        feedback,
        homestayId: homestayId || null,
        helpful: 0,
        unhelpful: 0,
        verified: false,
        submittedAt: new Date().toISOString(),
      };
      mockFeedback.push(savedFeedback);
      return res.status(201).json({ success: true, data: savedFeedback });
    }

    const normalizedHomestayId = toObjectIdIfValid(homestayId);

    const newFeedback = new Feedback({
      name,
      email,
      rating: numericRating,
      feedback,
      homestayId: normalizedHomestayId,
      submittedAt: new Date(),
    });

    const savedFeedback = await newFeedback.save();
    res.status(201).json({ success: true, data: savedFeedback });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 7. CREATE NEW BOOKING REQUEST
app.post('/api/bookings', async (req, res) => {
  try {
    const { name, email, phone, message, homestayId, checkInDate, checkOutDate, guestCount } = req.body;

    if (!name || !email || !phone || !checkInDate || !checkOutDate || !guestCount) {
      return res.status(400).json({ error: 'Missing required booking fields' });
    }

    const nights = Math.round((new Date(checkOutDate) - new Date(checkInDate)) / (1000 * 60 * 60 * 24));
    if (!Number.isFinite(nights) || nights <= 0) {
      return res.status(400).json({ error: 'Check-out must be after check-in date' });
    }

    const normalizedHomestayId = toObjectIdIfValid(homestayId);
    const store = getHomestayStore();
    const homestay = useMockDatabase
      ? store.find(item => item._id === homestayId)
      : normalizedHomestayId
        ? await store.findById(normalizedHomestayId)
        : null;

    if (!homestay) {
      return res.status(404).json({ error: 'Homestay not found' });
    }

    const requestedDates = normalizeDateRange(checkInDate, checkOutDate);
    const availabilityStore = getAvailabilityStore();
    let availableDateSet = new Set();

    if (useMockDatabase) {
      const rows = ensureMockAvailabilityRows(homestayId, requestedDates);
      availableDateSet = new Set(rows.filter(item => item.isAvailable).map(item => item.date));
    } else {
      const availabilityRows = await availabilityStore.find({
        homestayId: normalizedHomestayId,
        date: { $in: requestedDates },
      });

      if (availabilityRows.length > 0) {
        availableDateSet = new Set(availabilityRows.filter(item => item.isAvailable).map(item => item.date));
      } else {
        const fallback = Array.isArray(homestay.availability) ? homestay.availability : [];
        availableDateSet = new Set(fallback);
      }
    }

    const isAvailable = requestedDates.every(date => availableDateSet.has(date));

    if (!isAvailable) {
      return res.status(409).json({ error: 'Selected dates are not available' });
    }

    const bookingPayload = {
      name,
      email: email.toLowerCase(),
      phone,
      message: message || '',
      homestayId: homestay._id,
      checkInDate,
      checkOutDate,
      guestCount: Number(guestCount),
      nights,
      status: 'pending',
      submittedAt: new Date(),
    };

    if (useMockDatabase) {
      const savedBooking = {
        _id: createMockId('booking'),
        ...bookingPayload,
        ownerEmail: homestay.owner?.email || null,
        ownerName: homestay.owner?.name || null,
        notifiedOwner: false,
        guestNotified: false,
        submittedAt: bookingPayload.submittedAt.toISOString(),
      };

      void processBookingNotifications(
        savedBooking,
        {
          ...bookingPayload,
          submittedAt: bookingPayload.submittedAt,
        },
        homestay
      ).catch((error) => {
        console.error('Background booking notification failed (mock mode):', error);
      });

      mockBookings.push(savedBooking);

      requestedDates.forEach((date) => {
        const existing = mockAvailability.find(item => item.homestayId === homestayId && item.date === date);
        if (existing) {
          existing.isAvailable = false;
          existing.updatedAt = new Date().toISOString();
        } else {
          mockAvailability.push({
            homestayId,
            date,
            isAvailable: false,
            updatedAt: new Date().toISOString(),
          });
        }
      });

      const homeIndex = mockHomestays.findIndex(item => item._id === homestayId);
      if (homeIndex !== -1) {
        mockHomestays[homeIndex].availability = mockAvailability
          .filter(item => item.homestayId === homestayId && item.isAvailable)
          .map(item => item.date)
          .sort();
        mockHomestays[homeIndex].updatedAt = new Date().toISOString();
      }

      return res.status(201).json({
        success: true,
        data: savedBooking,
        notification: { sent: false, pending: true, reason: 'Notification is processing in the background' },
        guestNotification: { sent: false, pending: true, reason: 'Notification is processing in the background' },
      });
    }

    const savedBooking = await new Booking({
      ...bookingPayload,
      ownerEmail: homestay.owner?.email || null,
      ownerName: homestay.owner?.name || null,
      notifiedOwner: false,
      guestNotified: false,
    }).save();

    await Promise.all(requestedDates.map(date => availabilityStore.findOneAndUpdate(
      { homestayId: normalizedHomestayId, date },
      { $set: { isAvailable: false, updatedAt: new Date() } },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    )));

    const availableDates = await availabilityStore.find({ homestayId: normalizedHomestayId, isAvailable: true });
    await Homestay.findByIdAndUpdate(normalizedHomestayId, {
      availability: availableDates.map(item => item.date).sort(),
      updatedAt: new Date(),
    });

    void processBookingNotifications(
      savedBooking,
      {
        ...bookingPayload,
        submittedAt: savedBooking.submittedAt,
      },
      homestay,
      async (record) => {
        await record.save();
      }
    ).catch((error) => {
      console.error('Background booking notification failed:', error);
    });

    res.status(201).json({
      success: true,
      data: savedBooking,
      notification: { sent: false, pending: true, reason: 'Notification is processing in the background' },
      guestNotification: { sent: false, pending: true, reason: 'Notification is processing in the background' },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 8. GET ALL BOOKINGS
app.get('/api/bookings', requireAdmin, async (req, res) => {
  try {
    const store = getBookingStore();
    const bookings = useMockDatabase ? [...store].sort(sortBySubmittedAtDesc) : await store.find().sort({ submittedAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 9. GET BOOKINGS BY HOMESTAY ID
app.get('/api/bookings/homestay/:homestayId', requireAdmin, async (req, res) => {
  try {
    const store = getBookingStore();
    const homestayObjectId = toObjectIdIfValid(req.params.homestayId);

    if (!useMockDatabase && !homestayObjectId) {
      return res.json([]);
    }

    const bookings = useMockDatabase
      ? store.filter(item => item.homestayId === req.params.homestayId).sort(sortBySubmittedAtDesc)
      : await store.find({ homestayId: homestayObjectId }).sort({ submittedAt: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 10. ADMIN UPDATE BOOKING STATUS
app.patch('/api/bookings/:id/status', requireAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ['pending', 'confirmed', 'rejected'];

    if (!allowed.includes(status)) {
      return res.status(400).json({ error: 'Invalid status value' });
    }

    if (useMockDatabase) {
      const index = mockBookings.findIndex(item => item._id === req.params.id);
      if (index === -1) {
        return res.status(404).json({ error: 'Booking not found' });
      }

      mockBookings[index].status = status;
      mockBookings[index].updatedAt = new Date().toISOString();
      return res.json({ success: true, data: mockBookings[index] });
    }

    const bookingId = toObjectIdIfValid(req.params.id);
    if (!bookingId) {
      return res.status(400).json({ error: 'Invalid booking id' });
    }

    const updated = await Booking.findByIdAndUpdate(
      bookingId,
      { status, updatedAt: new Date() },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    res.json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 10A. ADMIN RESEND BOOKING NOTIFICATIONS
app.post('/api/bookings/:id/resend-notifications', requireAdmin, async (req, res) => {
  try {
    if (useMockDatabase) {
      const index = mockBookings.findIndex(item => item._id === req.params.id);
      if (index === -1) {
        return res.status(404).json({ error: 'Booking not found' });
      }

      const booking = mockBookings[index];
      const homestay = mockHomestays.find(item => String(item._id) === String(booking.homestayId));
      if (!homestay) {
        return res.status(404).json({ error: 'Homestay not found for booking' });
      }

      const notifications = await sendBookingNotifications({
        ...booking,
        guestCount: Number(booking.guestCount),
        submittedAt: booking.submittedAt,
      }, homestay);

      mockBookings[index].notifiedOwner = Boolean(notifications.ownerNotification.sent);
      mockBookings[index].guestNotified = Boolean(notifications.guestNotification.sent);
      mockBookings[index].updatedAt = new Date().toISOString();

      return res.json({
        success: true,
        data: mockBookings[index],
        notification: notifications.ownerNotification,
        guestNotification: notifications.guestNotification,
      });
    }

    const bookingId = toObjectIdIfValid(req.params.id);
    if (!bookingId) {
      return res.status(400).json({ error: 'Invalid booking id' });
    }

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    const homestay = await Homestay.findById(booking.homestayId);
    if (!homestay) {
      return res.status(404).json({ error: 'Homestay not found for booking' });
    }

    const notifications = await sendBookingNotifications({
      name: booking.name,
      email: booking.email,
      phone: booking.phone,
      message: booking.message,
      checkInDate: booking.checkInDate,
      checkOutDate: booking.checkOutDate,
      guestCount: booking.guestCount,
      nights: booking.nights,
      submittedAt: booking.submittedAt,
    }, homestay);

    booking.notifiedOwner = Boolean(notifications.ownerNotification.sent);
    booking.guestNotified = Boolean(notifications.guestNotification.sent);
    booking.updatedAt = new Date();
    await booking.save();

    return res.json({
      success: true,
      data: booking,
      notification: notifications.ownerNotification,
      guestNotification: notifications.guestNotification,
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

// 11. GET ALL FEEDBACK
app.get('/api/feedback', async (req, res) => {
  try {
    const store = getFeedbackStore();
    const { homestayId } = req.query;
    const homestayObjectId = toObjectIdIfValid(homestayId);

    if (useMockDatabase) {
      const feedback = homestayId
        ? store.filter(item => item.homestayId === homestayId).sort(sortBySubmittedAtDesc)
        : [...store].sort(sortBySubmittedAtDesc);
      return res.json(feedback);
    }

    if (homestayId && !homestayObjectId) {
      return res.json([]);
    }

    const filter = homestayObjectId ? { homestayId: homestayObjectId } : {};
    const feedback = await store.find(filter).sort({ submittedAt: -1 });
    res.json(feedback);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 11. GET FEEDBACK BY HOMESTAY ID
app.get('/api/feedback/homestay/:homestayId', async (req, res) => {
  try {
    const store = getFeedbackStore();
    const homestayObjectId = toObjectIdIfValid(req.params.homestayId);

    if (!useMockDatabase && !homestayObjectId) {
      return res.json([]);
    }

    const feedback = useMockDatabase
      ? store.filter(item => item.homestayId === req.params.homestayId).sort(sortBySubmittedAtDesc)
      : await store.find({ homestayId: homestayObjectId }).sort({ submittedAt: -1 });
    res.json(feedback);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 12. GET AVERAGE RATING FOR A HOMESTAY
app.get('/api/feedback/homestay/:homestayId/average-rating', async (req, res) => {
  try {
    if (useMockDatabase) {
      const store = mockFeedback.filter(item => item.homestayId === req.params.homestayId);
      if (store.length === 0) {
        return res.json({ avgRating: 0, count: 0 });
      }

      const total = store.reduce((sum, item) => sum + Number(item.rating), 0);
      return res.json({ avgRating: (total / store.length).toFixed(1), count: store.length });
    }

    const homestayObjectId = toObjectIdIfValid(req.params.homestayId);
    if (!homestayObjectId) {
      return res.json({ avgRating: 0, count: 0 });
    }

    const result = await Feedback.aggregate([
      { $match: { homestayId: homestayObjectId } },
      { $group: { _id: null, avgRating: { $avg: '$rating' }, count: { $sum: 1 } } }
    ]);

    if (result.length === 0) {
      return res.json({ avgRating: 0, count: 0 });
    }

    res.json({ 
      avgRating: result[0].avgRating.toFixed(1), 
      count: result[0].count 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 12A. ADMIN DELETE FEEDBACK
app.delete('/api/feedback/:id', requireAdmin, async (req, res) => {
  try {
    if (useMockDatabase) {
      const index = mockFeedback.findIndex(item => item._id === req.params.id);
      if (index === -1) {
        return res.status(404).json({ error: 'Feedback not found' });
      }

      const [deleted] = mockFeedback.splice(index, 1);
      return res.json({ success: true, data: deleted });
    }

    const feedbackId = toObjectIdIfValid(req.params.id);
    if (!feedbackId) {
      return res.status(400).json({ error: 'Invalid feedback id' });
    }

    const deleted = await Feedback.findByIdAndDelete(feedbackId);
    if (!deleted) {
      return res.status(404).json({ error: 'Feedback not found' });
    }

    return res.json({ success: true, data: deleted });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
});

// 13. UPDATE HOMESTAY AVAILABILITY
app.put('/api/homestays/:id/availability', async (req, res) => {
  try {
    const { availability } = req.body;

    if (!Array.isArray(availability)) {
      return res.status(400).json({ error: 'Availability must be an array of dates' });
    }

    if (useMockDatabase) {
      const index = mockHomestays.findIndex(item => item._id === req.params.id);

      if (index === -1) {
        return res.status(404).json({ error: 'Homestay not found' });
      }

      mockHomestays[index] = {
        ...mockHomestays[index],
        availability,
        updatedAt: new Date().toISOString(),
      };

      return res.json(mockHomestays[index]);
    }

    const updatedHomestay = await Homestay.findByIdAndUpdate(
      req.params.id,
      { availability },
      { new: true }
    );

    if (!updatedHomestay) {
      return res.status(404).json({ error: 'Homestay not found' });
    }

    res.json(updatedHomestay);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 14. HEALTH CHECK
app.get('/api/health', (req, res) => {
  res.json({
    status: 'Server is running',
    database: databaseConnected ? 'connected' : (useMockDatabase ? 'mock' : 'disconnected'),
    timestamp: new Date(),
  });
});

// 15. GUEST ASSISTANT (AI)
// The same handler Vercel runs as a serverless function, mounted here so the
// assistant also answers during local development (npm run dev). It needs one
// provider key (GEMINI_API_KEY / OPENAI_API_KEY / ANTHROPIC_API_KEY) in .env; with
// none it replies 503 and the widget hands the guest to the host on WhatsApp.
app.all('/api/chat', require('./api/chat'));

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error', message: err.message });
});

// Start Server
async function startServer() {
  await connectToDatabase();
  app.listen(PORT, () => {
    console.log(`🏠 HomestayHub Backend Server running on http://localhost:${PORT}`);
    console.log(`CORS origin: ${CORS_ORIGIN}`);
    if (useMockDatabase) {
      console.log('Running in mock data mode. Atlas is unavailable, but the API is still live.');
    }
  });
}

startServer();
