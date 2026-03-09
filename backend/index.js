import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { geofenceMiddleware } from './middleware/geofence.js';
import rateLimit from 'express-rate-limit';

import { initializeDatabase } from './models/schema.js';
import loanRoutes from './routes/loanRoutes.js';
import bankRoutes from './routes/bankRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

dotenv.config();

const app = express();

// Security Middlewares
app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:3000' }));
app.use(express.json());
app.use(morgan('common'));

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per `window` (here, per 15 minutes)
  message: 'Too many requests, please try again later.',
});
app.use('/api', limiter);

// Geofencing Middleware
// To test locally, you can comment this out or set custom IPs
app.use(geofenceMiddleware);

// Initialize DB schema on load
initializeDatabase().catch(err => console.error(err));

// Routes
app.use('/api/loans', loanRoutes);
app.use('/api/banks', bankRoutes);
app.use('/api/admin', adminRoutes);

// Root
app.get('/', (req, res) => {
  res.send('Creek Lend API Running');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
