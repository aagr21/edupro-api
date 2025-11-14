import { Module } from '@nestjs/common';
import { StudentsInfrastructureModule } from '@students/infrastructure/students-infrastructure.module';

@Module({
  imports: [StudentsInfrastructureModule],
  exports: [StudentsInfrastructureModule],
})
export class StudentsModule {}
