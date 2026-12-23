import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from '../products/entities/user.entity';
import { Post, PostDocument } from '../posts/schemas/post.schema';

@Injectable()
export class CombinedService {
  constructor(
    @InjectRepository(User) private userRepo: Repository<User>,
    @InjectModel(Post.name) private postModel: Model<PostDocument>,
  ) {}

  getUsers() {
    return this.userRepo.find();
  }

  getPosts() {
    return this.postModel.find().exec();
  }

  async getBoth() {
    const [users, posts] = await Promise.all([
      this.userRepo.find(),
      this.postModel.find().exec(),
    ]);
    return { users, posts };
  }
}