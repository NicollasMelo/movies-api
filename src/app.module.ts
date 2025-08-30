import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Movies } from './models/movies-entity';
import { UserModule } from './modules/movies-module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost', // seu host
      port: 3306, // porta do MySQL
      username: 'nicollas', // seu usuário
      password: '1020', // sua senha
      database: 'filmes', // seu banco
      entities: [Movies],
      synchronize: true, // só em dev, cria as tabelas automaticamente
    }),
    UserModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
