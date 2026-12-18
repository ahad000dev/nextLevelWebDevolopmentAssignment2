import { Request, Response } from 'express';
import { parseId } from '../../utils/parseId';
import { bookingService } from './booking.service';

const createBooking = async (req: Request, res: Response) => {
  const booking = await bookingService.createBooking(req.user!.id, req.body);

  res.status(201).json({
    success: true,
    message: 'Tickets booked successfully',
    data: booking,
  });
};

const getUserBookings = async (req:Request,res:Response) => {
  const bookings=await bookingService.getUserBookings(req.user!.id)

  res.status(200).json({
    success: true,
    message: 'Bookings retrieved successfully',
    data: bookings,
  });
};

const cancelBooking=async (req: Request, res: Response) => {
  const bookingId=parseId(req.params.id);
  const booking=await bookingService.cancelBooking(bookingId, req.user!.id);

  res.status(200).json({
    success: true,
    message: 'Booking cancelled successfully',
    data: booking,
  });
};

export const bookingController = {
  createBooking,
  getUserBookings,
  cancelBooking,
};
