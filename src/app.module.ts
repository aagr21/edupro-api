import { Module } from '@nestjs/common';
import { StudentsModule } from './contexts/students/students.module';
import { MongooseModule } from '@nestjs/mongoose';
import { getMongooseConfig } from './config/database.config';
import { validate } from './config/env.validation';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRootAsync({
      useFactory: getMongooseConfig,
    }),
    StudentsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
