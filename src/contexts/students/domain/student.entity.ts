import { v4 as uuid } from 'uuid';

export class StudentEntity {
  private constructor(
    public readonly id: string,
    public readonly firstName: string,
    public readonly secondName: string,
    public readonly lastName: string,
    public readonly maternalLastName: string,
  ) {
    // Normalización
    this.firstName = (firstName || '').trim();
    this.secondName = (secondName || '').trim();
    this.lastName = (lastName || '').trim();
    this.maternalLastName = (maternalLastName || '').trim();

    // Validaciones
    if (!this.id) throw new Error('ID is required');
    if (!this.firstName) throw new Error('First name is required');
    if (!this.lastName) throw new Error('Last name is required');
  }

  // ✅ Flujo 1: Creación desde la app → UUID en el dominio
  static create(
    firstName: string,
    secondName: string,
    lastName: string,
    maternalLastName: string,
  ): StudentEntity {
    return new StudentEntity(
      uuid(), // ✅ UUID generado aquí, en el dominio
      firstName,
      secondName,
      lastName,
      maternalLastName,
    );
  }

  // ✅ Flujo 2: Reconstrucción desde la BD → ID viene de fuera
  static fromPersistence(
    id: string,
    firstName: string,
    secondName: string,
    lastName: string,
    maternalLastName: string,
  ): StudentEntity {
    return new StudentEntity(
      id, // ✅ id ya está poblado (de _id.toString())
      firstName,
      secondName,
      lastName,
      maternalLastName,
    );
  }
}
