import { Injectable } from '@nestjs/common';
import { StudentRepositoryI } from '@students/domain/student.repository.interface';

@Injectable()
export class ListStudentsUseCase {
  constructor(private readonly studentRepository: StudentRepositoryI) {}

  async execute() {
    return this.studentRepository.findAll();
  }
}
