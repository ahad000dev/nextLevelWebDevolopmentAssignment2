import { Request, Response } from 'express';
import { parseId } from '../../utils/parseId';
import { eventService } from './event.service';

const createEvent = async (req: Request, res: Response) => {
  const event = await eventService.createEvent(req.user!.id, req.body);

  res.status(201).json({
    success:true,
    message:'Event created successfully',
    data: event,
  });
};

const getAllEvents = async (req: Request, res: Response) => {
  const search=typeof req.query.search === 'string' ? req.query.search : undefined;
  const events=await eventService.getAllEvents(search);

  res.status(200).json({
    success:true,
    message:'Events retrieved successfully',
    data:events,
  });
};

const getEventById=async (req: Request, res: Response) => {
  const eventId=parseId(req.params.id);
  const event=await eventService.getEventById(eventId);

  res.status(200).json({
    success: true,
    message: 'Event retrieved successfully',
    data: event,
  });


};

const updateEvent = async (req: Request, res: Response) => {
  const eventId =parseId(req.params.id)
  const event= await eventService.updateEvent(eventId, req.user!.id, req.body);

  res.status(200).json({
    success: true,
    message:'Event updated successfully',
    data:event,


  });
};

const deleteEvent = async (req: Request, res: Response) => {
  const eventId=parseId(req.params.id)
  await eventService.deleteEvent(eventId, req.user!.id);
  res.status(200).json({
    success: true,
    message: 'Event deleted successfully',
    data: null,
  });
};

export const eventController = {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
};
