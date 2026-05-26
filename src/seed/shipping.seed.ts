import { ShippingCostService }
    from '../shipping-cost/shipping-cost.service';

export async function seedShippingCosts(

    shippingService:
        ShippingCostService

) {

    const data = [

        {
            day: 'MONDAY',
            cost: 5
        },

        {
            day: 'TUESDAY',
            cost: 6
        },

        {
            day: 'WEDNESDAY',
            cost: 4
        },

        {
            day: 'THURSDAY',
            cost: 7
        },

        {
            day: 'FRIDAY',
            cost: 8
        },

        {
            day: 'SATURDAY',
            cost: 10
        },

        {
            day: 'SUNDAY',
            cost: 12
        }

    ];

    for (const item of data) {

        const exists =
            await shippingService.exists(
                item.day
            );

        if (!exists) {

            await shippingService.create(
                item
            );

        }

    }

    console.log(
        'Costos iniciales creados'
    );

}