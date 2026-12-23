import { CombinedModule } from './combined/combined.module';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';
import appConfig from './config/app.config';
import { TestEntity } from './products/entities/test.entity';
import { Product } from './products/entities/product.entity';
import { User } from './products/entities/user.entity';
import { Order } from './products/entities/order.entity';
import { OrdersModule } from './orders/orders.module';
import { AuthModule } from './auth/auth.module';
import { PostsModule } from './posts/posts.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig],
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_DATABASE'),
        entities: [TestEntity, Product, User, Order],
        synchronize: false, // структура базы меняется только через миграции
        logging: true,
      }),
    }),
        MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get('MONGODB_URI'),
      }),
      inject: [ConfigService],
    }),
    ProductsModule,
        OrdersModule,
            AuthModule,
                AuthModule,
    PostsModule,
        PostsModule,
    CombinedModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}