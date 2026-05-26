import {
    IsDateString,
    IsEmail,
    IsNotEmpty,
    IsString,
    MinLength
}
    from 'class-validator';

export class RegisterDto {

    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsNotEmpty()
    lastName: string;

    @IsString()
    @IsNotEmpty()
    gender: string;

    @IsDateString()
    birthDate: Date;

    @IsString()
    @IsNotEmpty()
    whatsapp: string;

    @IsEmail()
    email: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(6)
    password: string;

}