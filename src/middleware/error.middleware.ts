import { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';
import { AppError } from '../utils/AppError';

export const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
      ...(err.errors?{ errors:err.errors}:{}),
    });
    return;
  }
  if (err instanceof ZodError) {
    const errors = err.issues.map((issue) => ({
      field:issue.path.join('.')||'body',
      message:issue.message,
    }));
    res.status(400).json({
      success:false,
      message:'validation error',
      errors,
    });
    return;
  }
  if (err instanceof SyntaxError) {
    res.status(400).json({
      success:false,
      message:'invalid JSON payload',
    });
    return;
  }
  if (typeof err === 'object' && err !== null) {
    res.status(409).json({
      success:false,
      message:'resource already exist',
    });
    return;
  }
  res.status(500).json({
    success:false,
    message:'Internal Server Error',
  });
};
