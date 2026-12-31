import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { AuthService } from '../auth/auth.service';
import { TokenPayload } from '../implements/tokenPayload';
import { UserService } from '../user/user.service';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly authService: AuthService,
    private readonly userService: UserService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<TokenPayload>();

    const { authorization } = request.headers;
    try {
      const token = (authorization ?? '').split(' ')[1];
      const data = this.authService.checkToken(token);
      request.user = await this.userService.getUser(Number(data.id));
      return true;
    } catch (e) {
      console.log(e);
      return false;
    }
  }
}
