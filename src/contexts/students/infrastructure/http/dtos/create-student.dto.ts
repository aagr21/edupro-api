import { IsOptional, IsString } from 'class-validator';

export class CreateStudentDto {
  @IsString()
  firstName: string;

  @IsString()
  @IsOptional()
  secondName: string = '';

  @IsString()
  lastName: string;

  @IsString()
  @IsOptional()
  maternalLastName: string = '';
}
