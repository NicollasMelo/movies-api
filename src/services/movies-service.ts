import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Movies } from '../models/movies-entity';

@Injectable()
export class MoviesService {
  constructor(
    @InjectRepository(Movies)
    private readonly moviesRepository: Repository<Movies>,
  ) {}
  create(data: Partial<Movies>) {
    const newMovie = this.moviesRepository.create(data);
    return this.moviesRepository.save(newMovie);
  }

  findAll() {
    return this.moviesRepository.find();
  }
  findOne(id: number) {
    return this.moviesRepository.findOneBy({ id });
  }

  update(id: number, data: Partial<Movies>) {
    return this.moviesRepository.update(id, data);
  }

  remove(id: number) {
    return this.moviesRepository.delete(id);
  }
}
