import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config'
import { User } from './user/user.entity';
import { Category } from './category/category.entity';
import { Topic } from './topic/topic.entity';
import { Post } from './post/post.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    TypeOrmModule.forRoot({
      type: "postgres",
      host: process.env.DB_HOST || "localhost",
      port: Number(process.env.PORT) || 5433,
      username: process.env.DB_USERNAME || "saaifa",
      password: process.env.DB_PASSWORD || "forum",
      database: process.env.DB_NAME || "forum",
      entities: [
        User, Category, Topic, Post
      ],
      synchronize: true,
      autoLoadEntities: true
    })
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
