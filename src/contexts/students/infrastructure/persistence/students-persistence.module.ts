import { DynamicModule, Module, Provider } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import {
  StudentDocument,
  StudentSchema,
} from '@students/infrastructure/persistence/mongo/student.schema';
import { StudentRepository } from '@students/infrastructure/persistence/mongo/student.repository';
import { StudentRepositoryI } from '@students/domain/student.repository.interface';

const DatabaseModule: DynamicModule = MongooseModule.forFeature([
  {
    name: StudentDocument.name,
    schema: StudentSchema,
  },
]);

const RepositoryProvider: Provider = {
  provide: StudentRepositoryI,
  useClass: StudentRepository,
};

@Module({
  imports: [DatabaseModule],
  providers: [RepositoryProvider],
  exports: [StudentRepositoryI],
})
export class StudentsPersistenceModule {}
