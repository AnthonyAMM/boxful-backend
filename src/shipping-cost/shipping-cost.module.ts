import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { ShippingCostService } from './shipping-cost.service';

import {
  ShippingCost,
  ShippingCostSchema
} from './schemas/shipping-cost.schema';

@Module({

  imports: [

    MongooseModule.forFeature([

      {
        name: ShippingCost.name,
        schema: ShippingCostSchema
      }

    ])

  ],

  providers: [
    ShippingCostService
  ],

  exports: [
    ShippingCostService
  ]

})

export class ShippingCostModule { }