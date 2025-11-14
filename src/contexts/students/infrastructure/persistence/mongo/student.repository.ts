import { StudentEntity } from '@students/domain/student.entity';
import { StudentRepositoryI } from '@students/domain/student.repository.interface';
import { StudentDocument } from '@students/infrastructure/persistence/mongo/student.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

export class StudentRepository implements StudentRepositoryI {
  constructor(
    @InjectModel(StudentDocument.name)
    private readonly model: Model<StudentDocument>,
  ) {}

  // student.repository.ts
  async create(student: StudentEntity): Promise<StudentEntity> {
    // ✅ student.id ya es un UUID (por StudentEntity.create())
    const doc = await this.model.create({
      _id: student.id, // 👈 fuerza que _id = UUID
      firstName: student.firstName,
      secondName: student.secondName,
      lastName: student.lastName,
      maternalLastName: student.maternalLastName,
    });

    // ✅ Verificamos que se guardó con el mismo ID
    if (doc.id !== student.id) {
      throw new Error('ID mismatch after save');
    }

    return student; // ✅ id sigue siendo el UUID original
  }

  async findById(id: string): Promise<StudentEntity | null> {
    const doc = await this.model.findOne({ id }).exec();
    return doc
      ? StudentEntity.fromPersistence(
          doc.id,
          doc.firstName,
          doc.secondName,
          doc.lastName,
          doc.maternalLastName,
        )
      : null;
  }

  async findAll(): Promise<StudentEntity[]> {
    const docs = await this.model.find().exec();
    return docs.map((d) =>
      StudentEntity.fromPersistence(
        d.id,
        d.firstName,
        d.secondName,
        d.lastName,
        d.maternalLastName,
      ),
    );
  }
}
