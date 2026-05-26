import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';

import { ShippingCostModule } from '../shipping-cost/shipping-cost.module';

import {
  Order,
  OrderSchema
}
  from './schemas/order.schema';

@Module({

  imports: [

    ShippingCostModule,
    MongooseModule.forFeature([

      {
        name: Order.name,
        schema: OrderSchema
      }

    ])

  ],

  controllers: [
    OrdersController
  ],

  providers: [
    OrdersService
  ]

})

export class OrdersModule { }