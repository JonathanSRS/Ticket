import {
  createParamDecorator,
  ExecutionContext,
  NotFoundException,
} from '@nestjs/common';
import { TokenPayload } from '../implements/tokenPayload';

export const User = createParamDecorator(
  (filter: string, context: ExecutionContext) => {
    const request = context.switchToHttp().getRequest<TokenPayload>();
    if (!request.user) throw new NotFoundException('Não encontrado');
    if (filter) return request.user[filter];
    return request.user;
  },
);
