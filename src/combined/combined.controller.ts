import { Controller, Get } from '@nestjs/common';
import { CombinedService } from './combined.service';

@Controller('combined')
export class CombinedController {
  constructor(private combinedService: CombinedService) {}

  @Get('users')
  getUsers() {
    return this.combinedService.getUsers();
  }

  @Get('posts')
  getPosts() {
    return this.combinedService.getPosts();
  }

  @Get('both')
  getBoth() {
    return this.combinedService.getBoth();
  }
}