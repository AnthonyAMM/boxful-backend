import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module';

import { ShippingCostService }
  from './shipping-cost/shipping-cost.service';

import { seedShippingCosts }
  from './seed/shipping.seed';

async function bootstrap() {

  const app =
    await NestFactory.create(
      AppModule
    );

  const shippingService =
    app.get(
      ShippingCostService
    );

  await seedShippingCosts(
    shippingService
  );

  app.enableCors();
  await app.listen(
    process.env.PORT ?? 3000
  );

}

bootstrap();