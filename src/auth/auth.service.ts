import {
    Injectable,
    BadRequestException,
    UnauthorizedException
} from '@nestjs/common';

import * as bcrypt from 'bcrypt';
import { RegisterDto } from './dto/register.dto';

import { JwtService } from '@nestjs/jwt';

import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {

    constructor(
        private usersService: UsersService,
        private jwtService: JwtService
    ) { }

    async register(
        data: RegisterDto
    ) {

        const userExists =

            await this.usersService.findByEmail(

                data.email

            );

        if (userExists) {

            throw new BadRequestException(

                'El usuario ya existe'

            );

        }

        const hashedPassword =

            await bcrypt.hash(

                data.password,

                10

            );

        return this.usersService.create({

            ...data,

            password: hashedPassword

        });

    }

    async login(data: any) {

        const user =
            await this.usersService.findByEmail(
                data.email
            );

        if (!user) {

            throw new UnauthorizedException(
                'Credenciales incorrectas'
            );

        }

        const validPassword =
            await bcrypt.compare(
                data.password,
                user.password
            );

        if (!validPassword) {

            throw new UnauthorizedException(
                'Credenciales incorrectas'
            );

        }

        const token =
            this.jwtService.sign({

                id: user['_id'],

                email: user.email,

                name: user.name

            });

        return {

            token

        }

    }

}