import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from '../products/entities/order.entity';
import { Product } from '../products/entities/product.entity';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly ordersRepository: Repository<Order>,
    @InjectRepository(Product)
    private readonly productsRepository: Repository<Product>,
  ) {}

  async findAllWithPagination(page: number, limit: number, minPrice?: number) {
    const skip = (page - 1) * limit;

    const queryBuilder = this.ordersRepository
      .createQueryBuilder('order')
      .leftJoinAndSelect('order.productEntity', 'product')
      .leftJoinAndSelect('order.user', 'user')
      .orderBy('order.id', 'DESC')
      .skip(skip)
      .take(limit);

    if (minPrice !== undefined) {
      queryBuilder.andWhere('product.price >= :minPrice', { minPrice });
    }

    const [orders, total] = await queryBuilder.getManyAndCount();

    return {
      data: orders,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  // ❌ ПРОБЛЕМА N+1: для каждого заказа делается отдельный запрос к БД
  // Если заказов 100, будет 101 запрос (1 на список + 100 на продукты)
  async findAllWithNPlusOne() {
    const orders = await this.ordersRepository.find(); // 1 запрос
    
    for (const order of orders) {
      // N запросов — по одному на каждый заказ
      (order as any).productEntity = await this.productsRepository.findOneBy({ id: (order as any).productEntityId });
    }
    
    return orders;
  }

  // ✅ РЕШЕНИЕ: один запрос с JOIN через QueryBuilder
  async findAllOptimized() {
    return this.ordersRepository
      .createQueryBuilder('order')
      .leftJoinAndSelect('order.productEntity', 'product')
      .leftJoinAndSelect('order.user', 'user')
      .getMany(); // 1 запрос вместо N+1
  }
}