import cors from 'cors';
import express, { Request, Response } from 'express';
import { errorHandler } from './middleware/error.middleware';
import { authRoutes } from './modules/auth/auth.route';
import { bookingRoutes } from './modules/booking/booking.route';
import { eventRoutes } from './modules/event/event.route';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'EventHive API is running',
    data: null,
  });
});

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/events', eventRoutes);
app.use('/api/v1/bookings', bookingRoutes);

app.use((_req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

app.use(errorHandler);

export default app;
