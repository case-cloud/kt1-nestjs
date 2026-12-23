import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { PostsService } from './posts.service';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Posts (MongoDB)')
@Controller('posts')
export class PostsController {
  constructor(private postsService: PostsService) {}

  @ApiOperation({ summary: 'Получить все посты' })
  @Get()
  findAll() {
    return this.postsService.findAll();
  }

  @ApiOperation({ summary: 'Получить пост по id' })
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.postsService.findOne(id);
  }

  @ApiOperation({ summary: 'Создать пост' })
  @Post()
  create(@Body() dto: { title: string; content?: string; authorName?: string; category?: string; price?: number }) {
    return this.postsService.create(dto);
  }

  @ApiOperation({ summary: 'Обновить пост' })
  @Put(':id')
  update(@Param('id') id: string, @Body() dto: { title?: string; content?: string; authorName?: string; category?: string; price?: number }) {
    return this.postsService.update(id, dto);
  }

  @ApiOperation({ summary: 'Удалить пост' })
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.postsService.remove(id);
  }

  @ApiOperation({ summary: 'Статистика: общее количество и средняя цена' })
  @Get('stats')
  getStats() {
    return this.postsService.getStats();
  }

  @ApiOperation({ summary: 'Группировка по категориям (price > 100)' })
  @Get('category-stats')
  countByCategory() {
    return this.postsService.countByCategory();
  }
}