import { Module } from '@nestjs/common';
import { StudentsController } from './http/students.controller';
import { StudentsPersistenceModule } from './persistence/students-persistence.module';
import {
  CreateStudentUseCase,
  FindStudentByIdUseCase,
  ListStudentsUseCase,
} from '@students/application/use-cases';

@Module({
  imports: [StudentsPersistenceModule],
  controllers: [StudentsController],
  providers: [
    CreateStudentUseCase,
    FindStudentByIdUseCase,
    ListStudentsUseCase,
  ],
  exports: [StudentsPersistenceModule],
})
export class StudentsInfrastructureModule {}
