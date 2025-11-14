import { Injectable, NotFoundException } from '@nestjs/common';
import { StudentRepositoryI } from '@students/domain/student.repository.interface';

@Injectable()
export class FindStudentByIdUseCase {
  constructor(private readonly studentRepository: StudentRepositoryI) {}

  async execute(id: string) {
    const student = await this.studentRepository.findById(id);
    if (!student)
      throw new NotFoundException(`Student with ID ${id} not found`);
    return student;
  }
}
