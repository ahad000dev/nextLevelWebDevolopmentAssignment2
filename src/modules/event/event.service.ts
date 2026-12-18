import { pool } from '../../config/db';
import { AppError } from '../../utils/AppError';
import { CreateEventInput, UpdateEventInput } from './event.validation';

const createEvent = async (organizerId: number, payload: CreateEventInput) => {
  const result=await pool.query(
    `INSERT INTO events (
      title, description, category, date, location, total_seats, available_seats, price, organizer_id
    )
    VALUES ($1, $2, $3, $4, $5, $6, $6, $7, $8)
    RETURNING id, title, description, category, date, location, total_seats, available_seats, price, organizer_id, created_at, updated_at`,
    [
      payload.title,
      payload.description,
      payload.category,
      payload.date,
      payload.location,
      payload.total_seats,
      payload.price.toFixed(2),
      organizerId,
    ]


  )

  return result.rows[0]
}

const getAllEvents=async (search?: string) => {
  if (search && search.trim().length > 0) {
    const result = await pool.query(
      `SELECT id, title, description, category, date, location, total_seats, available_seats, price, organizer_id, created_at, updated_at
       FROM events
       WHERE title ILIKE $1 OR description ILIKE $1
       ORDER BY created_at DESC`,
      [`%${search.trim()}%`]
    );
    return result.rows
  }


  const result=await pool.query(
    `SELECT id, title, description, category, date, location, total_seats, available_seats, price, organizer_id, created_at, updated_at
     FROM events
     ORDER BY created_at DESC`
  )
  return result.rows
};

const getEventById = async (eventId: number) => {
  const result = await pool.query(
    `SELECT
       e.id, e.title, e.description, e.category, e.date, e.location,
       e.total_seats, e.available_seats, e.price, e.organizer_id,
       e.created_at, e.updated_at,
       u.id AS org_id, u.name AS org_name, u.email AS org_email
     FROM events e
     JOIN users u ON e.organizer_id = u.id
     WHERE e.id = $1`,
    [eventId]
  );

  const row = result.rows[0]
  if (!row) {
    throw new AppError(404, 'Event not found')
  }

  return {
    id: row.id,
    title: row.title,
    description: row.description,
    category: row.category,
    date: row.date,
    location: row.location,
    total_seats: row.total_seats,
    available_seats: row.available_seats,
    price: row.price,
    organizer_id: row.organizer_id,
    organizer: {
      id: row.org_id,
      name: row.org_name,
      email: row.org_email,
    },
    created_at: row.created_at,
    updated_at: row.updated_at,
  }
}



const updateEvent = async (eventId:number,organizerId: number,payload: UpdateEventInput) => {
  const existingResult=await pool.query(
    'SELECT id, organizer_id FROM events WHERE id = $1',
    [eventId]
  );

  const existing = existingResult.rows[0];
  if (!existing) {
    throw new AppError(404, 'Event not found');
  }

  if (existing.organizer_id !== organizerId) {
    throw new AppError(403, 'Forbidden: You can only update your own events');
  }

  const updates: string[] = []


  const values: unknown[] = []
  let paramIndex = 1;



  if (payload.title !== undefined) {
    updates.push(`title = $${paramIndex++}`);
    values.push(payload.title);
  }
  
  if (payload.description !== undefined) {
    updates.push(`description = $${paramIndex++}`);
    values.push(payload.description)


  }

  if (payload.category !== undefined) {
    updates.push(`category = $${paramIndex++}`)
    values.push(payload.category);
  }


  if (payload.date!==undefined) {
    updates.push(`date = $${paramIndex++}`)

    values.push(payload.date)
  }
  if (payload.location!==undefined) {
    updates.push(`location = $${paramIndex++}`)
    values.push(payload.location);
  }
  if (payload.price!==undefined) {
    updates.push(`price = $${paramIndex++}`);
    values.push(payload.price.toFixed(2));
  }

  if (payload.total_seats!==undefined) {
    const soldResult = await pool.query(
      `SELECT COALESCE(SUM(tickets_booked), 0)::int AS sold
       FROM bookings
       WHERE event_id = $1 AND status = 'confirmed'`,
      [eventId]
    );
    const sold = soldResult.rows[0].sold as number;
    const newAvailableSeats = payload.total_seats - sold;

    if (newAvailableSeats<0) {
      throw new AppError(
        400,
        'total_seats cannot be lower than the number of tickets already sold'
      )
    }

    updates.push(`total_seats = $${paramIndex++}`);
    values.push(payload.total_seats)
    updates.push(`available_seats = $${paramIndex++}`);
    values.push(newAvailableSeats)


  }

  updates.push('updated_at = NOW()');
  values.push(eventId);

  const result = await pool.query(
    `UPDATE events
     SET ${updates.join(', ')}
     WHERE id = $${paramIndex}
     RETURNING id, title, description, category, date, location, total_seats, available_seats, price, organizer_id, created_at, updated_at`,
    values
  );

  return result.rows[0];
}

const deleteEvent = async (eventId: number, organizerId: number) => {
  const existingResult = await pool.query(
    'SELECT id, organizer_id FROM events WHERE id = $1',
    [eventId]
  );

  const existing = existingResult.rows[0];
  if (!existing) {
    throw new AppError(404, 'Event not found');
  }

  if (existing.organizer_id !== organizerId) {
    throw new AppError(403, 'Forbidden: You can only delete your own events');
  }

  const confirmedBookings = await pool.query(
    `SELECT id FROM bookings WHERE event_id = $1 AND status = 'confirmed' LIMIT 1`,
    [eventId]
  );

  if (confirmedBookings.rows.length > 0) {
    throw new AppError(400, 'Cannot delete an event that has confirmed bookings');
  }

  await pool.query('DELETE FROM events WHERE id = $1', [eventId]);
};

export const eventService = {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
};
