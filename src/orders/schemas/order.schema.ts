import {
  Prop,
  Schema,
  SchemaFactory
} from '@nestjs/mongoose';

import {
  HydratedDocument
} from 'mongoose';

import mongoose from 'mongoose';

export type OrderDocument =
  HydratedDocument<Order>;

@Schema({
  timestamps: true
})

export class Order {

  @Prop({

    type: {

      firstName: {
        type: String,
        required: true
      },

      lastName: {
        type: String,
        required: true
      },

      email: {
        type: String,
        required: true
      },

      phone: {
        type: String,
        required: true
      }

    },

    required: true

  })

  customer: {

    firstName: string;

    lastName: string;

    email: string;

    phone: string;

  };

  @Prop({

    type: {

      address: {
        type: String,
        required: true
      },

      department: {
        type: String,
        required: true
      },

      municipality: {
        type: String,
        required: true
      },

      reference: {
        type: String,
        required: true
      }

    },

    required: true

  })

  delivery: {

    address: string;

    department: string;

    municipality: string;

    reference: string;

  };

  @Prop()
  scheduledDate: Date;

  @Prop()
  instructions: string;

  @Prop({

    type: [{

      content: {
        type: String,
        required: true
      },

      weight: {
        type: Number,
        required: true
      },

      length: {
        type: Number,
        required: true
      },

      width: {
        type: Number,
        required: true
      },

      height: {
        type: Number,
        required: true
      }

    }],

    default: []

  })

  packages: {

    content: string;

    weight: number;

    length: number;

    width: number;

    height: number;

  }[];

  @Prop({

    enum: [
      'COD',
      'STANDARD'
    ],

    required: true

  })

  serviceType: string;

  @Prop({
    default: 0
  })
  expectedAmount: number;

  @Prop({
    default: 0
  })
  collectedAmount: number;

  @Prop({

    enum: [
      'PENDING',
      'DELIVERED'
    ],

    default: 'PENDING'

  })

  status: string;

  @Prop({
    default: 0
  })
  shippingCost: number;

  @Prop({
    default: 0
  })
  codCommission: number;

  @Prop({
    default: 0
  })
  liquidation: number;

  @Prop({

    type: mongoose.Schema.Types.ObjectId,

    ref: 'User',

    required: true

  })

  userId: string;

}

export const OrderSchema =
  SchemaFactory.createForClass(Order);