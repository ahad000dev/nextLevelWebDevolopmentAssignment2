import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { AppError } from '../utils/AppError';

interface JwtPayload {
  id:number;
  role:'attendee'|'organizer';
}

export const authenticate = (req: Request, _res: Response, next: NextFunction) => {
  const authHeader=req.headers.authorization;

  if (!authHeader) {
    throw new AppError(401,'unauthorized token is missed');
  }

  const token = authHeader.startsWith('Bearer ')?authHeader.slice(7).trim():authHeader.trim();
  if (!token) {
    throw new AppError(401, 'unauthorize token is missed');
  }

  try {
    const decoded=jwt.verify(token, env.jwtSecret) as JwtPayload;
    req.user ={
      id: decoded.id,
      role: decoded.role,
    };
    next();
  } catch {
    throw new AppError(401, 'unauthorize  invald or expire token');
  }
};

export const authorize=(...roles:('attendee'|'organizer')[])=>{
  return (req: Request, _res: Response, next: NextFunction)=>{
    if (!req.user) {
      throw new AppError(401, 'unauthorized: token is missing');
    }

    if (!roles.includes(req.user.role)) {
      throw new AppError(403, 'forbidden: insufficient permission');
    }
    next();
  };
};
