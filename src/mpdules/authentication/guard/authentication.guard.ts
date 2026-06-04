


import {CanActivate,ExecutionContext,Injectable,UnauthorizedException,} from '@nestjs/common';
import { Request } from 'express';
import { TokenService } from 'src/common/service/token.service';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly tokenService: TokenService) {}

  async canActivate(
    context: ExecutionContext,
  ): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();

    const authorization = request.headers.authorization;

    if (!authorization) {
      throw new UnauthorizedException('Authorization header is required');
    }

    const [bearer, token] = authorization.split(' ');

    if (bearer !== 'Bearer' || !token) {
      throw new UnauthorizedException('Invalid token format');
    }

    const decoded = await this.tokenService.decodedToken({
      token,
    });

    request['user'] = decoded;

    return true;
  }
}