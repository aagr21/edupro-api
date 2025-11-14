import { SchoolEntity } from './school.entity';

export abstract class SchoolRepositoryI {
  abstract create(school: SchoolEntity): Promise<SchoolEntity>;
  abstract findById(id: string): Promise<SchoolEntity | null>;
  abstract findAll(): Promise<SchoolEntity[]>;
}
