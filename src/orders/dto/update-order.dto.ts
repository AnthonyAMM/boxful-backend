import {
    IsEnum,
    IsNumber,
    IsOptional,
    Min
} from 'class-validator';

export class UpdateOrderDto {

    @IsOptional()

    @IsEnum([
        'PENDING',
        'DELIVERED'
    ])

    status: string;

    @IsOptional()

    @IsNumber()

    @Min(0)

    collectedAmount: number;

}