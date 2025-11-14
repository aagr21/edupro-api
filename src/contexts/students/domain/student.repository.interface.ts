import { StudentEntity } from './student.entity';

export abstract class StudentRepositoryI {
  abstract create(student: StudentEntity): Promise<StudentEntity>;
  abstract findById(id: string): Promise<StudentEntity | null>;
  abstract findAll(): Promise<StudentEntity[]>;
}
