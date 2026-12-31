import { Request } from 'express';
export interface TokenPayload extends Request {
  user: any;
  tokenPayload: any;
}
