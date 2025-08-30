import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MoviesController } from '../controllers/movies-controller';
import { MoviesService } from '../services/movies-service';
import { Movies } from '../models/movies-entity';

@Module({
  imports: [TypeOrmModule.forFeature([Movies])],
  controllers: [MoviesController],
  providers: [MoviesService],
})
export class UserModule {}
