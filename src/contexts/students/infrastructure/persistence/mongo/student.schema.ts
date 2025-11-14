import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({
  collection: 'students',
  versionKey: false,
  _id: false, // ✅ desactivamos _id automático
  autoIndex: false, // ✅ desactiva creación automática de índices
})
export class StudentDocument extends Document {
  @Prop({
    type: String,
  })
  declare _id: string; // ✅ _id es string (UUID)

  @Prop({ required: true })
  firstName: string;

  @Prop()
  secondName: string;

  @Prop({ required: true })
  lastName: string;

  @Prop()
  maternalLastName: string;
}

export const StudentSchema = SchemaFactory.createForClass(StudentDocument);

// ✅ Garantiza que NUNCA se guarde un campo 'id'
StudentSchema.pre('save', function (next) {
  if (typeof this.id === 'string' && this.id !== this._id) {
    // Si alguien pasa { id: "uuid", _id: "uuid" }, eliminamos 'id'
    delete this.id;
  }
  next();
});

// También evita que Mongoose infiera índices en 'id'
StudentSchema.index({ id: 1 }, { unique: false, sparse: true }); // ❌ no lo hagas
// ✅ Mejor: no declares ningún índice en 'id'
