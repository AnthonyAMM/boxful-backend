import {

    IsArray,
    IsDateString,
    IsEnum,
    IsNotEmpty,
    IsNumber,
    IsObject,
    IsOptional,
    IsString

}

    from 'class-validator';

export class CreateOrderDto {

    @IsObject()

    customer: {

        firstName: string;

        lastName: string;

        email: string;

        phone: string;

    };

    @IsObject()

    delivery: {

        address: string;

        department: string;

        municipality: string;

        reference: string;

    };

    @IsOptional()

    @IsDateString()

    scheduledDate: Date;

    @IsOptional()

    @IsString()

    instructions: string;

    @IsArray()

    packages: {

        content: string;

        weight: number;

        length: number;

        width: number;

        height: number;

    }[];

    @IsEnum([
        'COD',
        'STANDARD'
    ])

    serviceType: string;

    @IsNumber()

    expectedAmount: number;

}