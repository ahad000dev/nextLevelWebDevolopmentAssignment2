declare namespace Express {
  export interface Request {
    user?:{
      id:number
      role:'attendee'|'organizer'
    };
  }
}
