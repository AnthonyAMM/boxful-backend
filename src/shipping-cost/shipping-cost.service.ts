import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';

import { Model } from 'mongoose';

import { ShippingCost }
    from './schemas/shipping-cost.schema';

@Injectable()
export class ShippingCostService {

    constructor(
        @InjectModel(ShippingCost.name)
        private shippingCostModel:
            Model<ShippingCost>
    ) { }

    async findByDay(day: string) {

        return await
            this.shippingCostModel.findOne({
                day
            });

    }

    async exists(day: string) {

        return await
            this.shippingCostModel.findOne({
                day
            });

    }

    async create(data: any) {

        return await
            this.shippingCostModel.create(
                data
            );

    }

}