import { Controller, Get, Query } from '@nestjs/common';
import { OrdersService } from './orders.service';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  findAll(
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '10',
    @Query('minPrice') minPrice?: string,
  ) {
    return this.ordersService.findAllWithPagination(+page, +limit, minPrice ? +minPrice : undefined);
  }

  // ❌ Демонстрация проблемы N+1
  @Get('n-plus-one')
  findAllNPlusOne() {
    return this.ordersService.findAllWithNPlusOne();
  }

  // ✅ Оптимизированный запрос через QueryBuilder (JOIN)
  @Get('optimized')
  findAllOptimized() {
    return this.ordersService.findAllOptimized();
  }
}