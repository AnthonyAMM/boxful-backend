import {
    Injectable,
    CanActivate,
    ExecutionContext,
    UnauthorizedException
} from '@nestjs/common';

import { ConfigService } from '@nestjs/config';

import * as jwt from 'jsonwebtoken';

@Injectable()
export class JwtAuthGuard
    implements CanActivate {

    constructor(
        private configService:
            ConfigService
    ) { }

    canActivate(
        context: ExecutionContext
    ): boolean {

        const request =
            context.switchToHttp().getRequest();

        const authHeader =
            request.headers.authorization;

        if (!authHeader) {

            throw new UnauthorizedException(
                'Token no proporcionado'
            );

        }

        const token =
            authHeader.split(' ')[1];

        try {

            const payload =
                jwt.verify(

                    token,

                    this.configService.get<string>(
                        'JWT_SECRET'
                    )!

                );

            request.user =
                payload;

            return true;

        } catch {

            throw new UnauthorizedException(
                'Token inválido'
            );

        }

    }

}