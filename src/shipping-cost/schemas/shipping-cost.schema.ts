import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ShippingCostDocument =
    HydratedDocument<ShippingCost>;

@Schema()
export class ShippingCost {

    @Prop({
        required: true,
        unique: true
    })
    day: string;

    @Prop({
        required: true
    })
    cost: number;

}

export const ShippingCostSchema =
    SchemaFactory.createForClass(
        ShippingCost
    );