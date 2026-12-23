import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { User } from '../products/entities/user.entity';
import { Post, PostSchema } from '../posts/schemas/post.schema';
import { CombinedService } from './combined.service';
import { CombinedController } from './combined.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([User]),        // PostgreSQL
    MongooseModule.forFeature([{ name: Post.name, schema: PostSchema }]), // MongoDB
  ],
  controllers: [CombinedController],
  providers: [CombinedService],
})
export class CombinedModule {}