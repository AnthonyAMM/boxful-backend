import {
    Controller,
    Post,
    Get,
    Body,
    Req,
    UseGuards,
    Param,
    Patch,
    Query
} from '@nestjs/common';

import { OrdersService }
    from './orders.service';

import { JwtAuthGuard }
    from '../auth/guards/jwt-auth.guard';

import { CreateOrderDto }
    from './dto/create-order.dto';

import { UpdateOrderDto }
    from './dto/update-order.dto';

@Controller('orders')

export class OrdersController {

    constructor(

        private ordersService:
            OrdersService

    ) { }

    @UseGuards(
        JwtAuthGuard
    )

    @Post()
    create(

        @Body()
        data: CreateOrderDto,

        @Req()
        req

    ) {

        

        return this.ordersService.create(

            data,

            req.user.id

        );

    }

    @UseGuards(JwtAuthGuard)
    @Get()
    getOrders(
        @Req() req,

        @Query('status')
        status?: string,

        @Query('serviceType')
        serviceType?: string,

        @Query('search')
        search?: string,

        @Query('page')
        page?: number,

        @Query('limit')
        limit?: number
    ) {

        
        return this.ordersService.findByUser(

            req.user.id,

            status,

            serviceType,

            search,

            page,

            limit
        );

    }
    @Patch(
        'webhook/:id'
    )

    updateOrder(

        @Param('id')
        id: string,

        @Body()
        data: UpdateOrderDto

    ) {

        return this.ordersService.updateOrder(

            id,

            data

        );

    }

}