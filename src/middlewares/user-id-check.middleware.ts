import { BadRequestException, NestMiddleware } from '@nestjs/common';
import type { Request, Response } from 'express';
export class UserIdCheckMiddleware implements NestMiddleware {
  use(req: Request, res: Response, _next: (error?: any) => void) {
    if (isNaN(Number(req.params.id)) || Number(req.params.id) <= 0)
      throw new BadRequestException('ID inválido ');
    _next();
  }
}
