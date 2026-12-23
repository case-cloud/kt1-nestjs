import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Post, PostDocument } from './schemas/post.schema';

@Injectable()
export class PostsService {
  constructor(
    @InjectModel(Post.name) private postModel: Model<PostDocument>,
  ) {}

  findAll() {
    return this.postModel.find().exec();
  }

  findOne(id: string) {
    return this.postModel.findById(id).exec();
  }

  create(dto: { title: string; content?: string; authorName?: string }) {
    return this.postModel.create(dto);
  }

  update(id: string, dto: { title?: string; content?: string; authorName?: string }) {
    return this.postModel
      .findByIdAndUpdate(id, dto, { new: true })
      .exec();
  }

  remove(id: string) {
    return this.postModel.findByIdAndDelete(id).exec();
  }

    // Мини-задание 1: общее количество и средняя цена
  getStats() {
    return this.postModel.aggregate([
      {
        $group: {
          _id: null, // группируем всё вместе
          total: { $sum: 1 }, // общее количество
          avgPrice: { $avg: '$price' }, // средняя цена
        },
      },
    ]);
  }

  // Мини-задание 2: группировка по category с фильтром price > 100
  countByCategory() {
    return this.postModel.aggregate([
      {
        $match: { price: { $gt: 100 } }, // фильтруем товары с ценой > 100
      },
      {
        $group: {
          _id: '$category', // группируем по category
          count: { $sum: 1 }, // количество в группе
          avgPrice: { $avg: '$price' }, // средняя цена
        },
      },
      {
        $sort: { count: -1 }, // сортируем по убыванию
      },
    ]);
  }
}