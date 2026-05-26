import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';

import { Model } from 'mongoose';

import { Order }
    from './schemas/order.schema';

import { ShippingCostService }
    from '../shipping-cost/shipping-cost.service';

@Injectable()
export class OrdersService {

    constructor(

        @InjectModel(Order.name)
        private orderModel: Model<Order>,

        private shippingService:
            ShippingCostService

    ) { }

    async create(

        data: any,

        userId: string

    ) {

        const days = [

            'SUNDAY',
            'MONDAY',
            'TUESDAY',
            'WEDNESDAY',
            'THURSDAY',
            'FRIDAY',
            'SATURDAY'

        ];

        const today =
            days[new Date().getDay()];

        const shippingData =
            await this.shippingService.findByDay(
                today
            );

        const shippingCost =
            shippingData?.cost || 0;

        let commission = 0;

        let liquidation = 0;

        if (
            data.serviceType === 'COD'
        ) {

            commission =
                data.expectedAmount
                * 0.0001;

            commission =
                Math.min(
                    commission,
                    25
                );

        }

        liquidation =

            data.expectedAmount
            -
            shippingCost
            -
            commission;

        return await this.orderModel.create({

            ...data,

            shippingCost,

            codCommission:
                commission,

            liquidation,

            status: 'PENDING',

            userId

        });

    }

    async findByUser(

        userId: string,

        status?: string,

        serviceType?: string,

        search?: string,

        page: number = 1,

        limit: number = 10

    ) {

        const filter: any = {

            userId

        };

        if (status) {

            filter.status =
                status;

        }

        if (serviceType) {

            filter.serviceType =
                serviceType;

        }

        if (search) {

            filter.$or = [

                {

                    'customer.firstName': {

                        $regex: search,

                        $options: 'i'

                    }

                },

                {

                    'customer.lastName': {

                        $regex: search,

                        $options: 'i'

                    }

                },

                {

                    'packages.content': {

                        $regex: search,

                        $options: 'i'

                    }

                }

            ];

        }

        const skip = (page - 1) * limit;

        const total =

            await this.orderModel.countDocuments(
                filter
            );

        const orders =

            await this.orderModel.find(
                filter
            )
                .sort({
                    createdAt: -1
                })
                .skip(skip)
                .limit(limit);

        return {

            total,

            page,

            limit,

            totalPages:
                Math.ceil(
                    total / limit
                ),

            data: orders

        };

    }
    async updateOrder(

        id: string,

        data: any

    ) {

        const order =
            await this.orderModel.findById(
                id
            );

        if (!order) {

            throw new Error(
                'Orden no encontrada'
            );

        }

        let commission = 0;

        let liquidation = 0;

        if (
            order.serviceType === 'COD'
        ) {

            commission =
                data.collectedAmount
                * 0.0001;

            commission =
                Math.min(
                    commission,
                    25
                );

            liquidation =

                data.collectedAmount
                -
                order.shippingCost
                -
                commission;

        } else {

            liquidation =
                -order.shippingCost;

        }

        return await this.orderModel.findByIdAndUpdate(

            id,

            {

                status: data.status,

                collectedAmount:
                    data.collectedAmount,

                codCommission:
                    commission,

                liquidation

            },

            {
                returnDocument: 'after'
            }

        );

    }

}