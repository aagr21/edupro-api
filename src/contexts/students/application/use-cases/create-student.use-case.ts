import { Injectable } from '@nestjs/common';
import { StudentEntity } from '@students/domain/student.entity';
import { StudentRepositoryI } from '@students/domain/student.repository.interface';

@Injectable()
export class CreateStudentUseCase {
  constructor(private readonly studentRepository: StudentRepositoryI) {}

  async execute(
    firstName: string,
    secondName: string,
    lastName: string,
    maternalLastName: string,
  ): Promise<StudentEntity> {
    const student = StudentEntity.create(
      firstName,
      secondName,
      lastName,
      maternalLastName,
    );
    return this.studentRepository.create(student);
  }
}
