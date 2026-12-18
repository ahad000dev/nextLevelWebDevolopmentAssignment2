import { AppError } from './AppError';

export const parseId=(rawId: string | string[] | undefined): number => {
  const value = Array.isArray(rawId) ? rawId[0] : rawId;
  if (!value||!/^\d+$/.test(value)) {
    throw new AppError(400, 'Invalid ID parameter');
  }


  const id=Number(value)
  if (id<=0) {
    throw new AppError(400, 'Invalid ID parameter');
  }


  return id
};
