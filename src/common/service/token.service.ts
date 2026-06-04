import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { JwtPayload, SignOptions, VerifyOptions } from 'jsonwebtoken';
import { RoleEnum,AudienceEnum,TokenTypeEnum,} from '../enum';
import {TOKEN_SECRET_KEY,TOKEN_SECRET_REFERSH_KEY,TOKEN_SYSTEM_REFERSH_SECRET_KEY,TOKEN_SYSTEM_SECRET_KEY,} from '../../config/config';

@Injectable()
export class TokenService {
  constructor(private readonly jwtService: JwtService) {}

  sign = async ({
    payload,
    secret,
    options,
  }: {
    payload: object;
    secret?: string;
    options?: SignOptions;
  }): Promise<string> => {
    return this.jwtService.signAsync(payload, {
      secret,
      ...options,
    });
  };

  verify = async ({
    token,
    secret,
    options,
  }: {
    token: string;
    secret?: string;
    options?: VerifyOptions;
  }): Promise<JwtPayload> => {
    return this.jwtService.verifyAsync(token, {
      secret,
      ...options,
    });
  };

  detectSignatureLevel = (role: RoleEnum) => {
    if (role === RoleEnum.ADMIN) {
      return {
        accessSignature: TOKEN_SYSTEM_SECRET_KEY,
        refreshSignature: TOKEN_SYSTEM_REFERSH_SECRET_KEY,
      };
    }

    return {
      accessSignature: TOKEN_SECRET_KEY,
      refreshSignature: TOKEN_SECRET_REFERSH_KEY,
    };
  };

  getTokenSignature = async (role: RoleEnum) => {
    let accessSignature: string;
    let refreshSignature: string;
    let audience: AudienceEnum;

    switch (role) {
      case RoleEnum.ADMIN:
        accessSignature = TOKEN_SYSTEM_SECRET_KEY;
        refreshSignature = TOKEN_SYSTEM_REFERSH_SECRET_KEY;
        audience = AudienceEnum.SYSTEM;
        break;

      default:
        accessSignature = TOKEN_SECRET_KEY;
        refreshSignature = TOKEN_SECRET_REFERSH_KEY;
        audience = AudienceEnum.USER;
        break;
    }

    return {
      accessSignature,
      refreshSignature,
      audience,
    };
  };

  decodedToken = async ({
    token,
    tokenType,
  }: {
    token: string;
    tokenType?: TokenTypeEnum;
  }) => {
    if (!token) {
      throw new Error('token is required');
    }

    const decoded = await this.verify({
      token,
    });

    return decoded;
  };
}