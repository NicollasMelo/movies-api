// src/controllers/movies.controller.ts
import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
} from '@nestjs/common';
import { MoviesService } from '../services/movies-service';

@Controller('movies')
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) {}

  @Post()
  create(
    @Body()
    data: {
      name: string;
      description: string;
      avaliation: string;
      logo: string;
    },
  ) {
    return this.moviesService.create(data);
  }

  @Get()
  findAll() {
    return this.moviesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.moviesService.findOne(id);
  }

  @Put(':id')
  update(
    @Param('id') id: number,
    @Body()
    data: {
      name?: string;
      description?: string;
      avaliation?: string;
      logo?: string;
    },
  ) {
    return this.moviesService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.moviesService.remove(id);
  }
}
