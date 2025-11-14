import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { CreateStudentDto } from '@students/infrastructure/http/dtos';
import {
  CreateStudentUseCase,
  FindStudentByIdUseCase,
  ListStudentsUseCase,
} from '@students/application/use-cases';

@Controller('students')
@UsePipes(new ValidationPipe({ whitelist: true }))
export class StudentsController {
  constructor(
    private readonly createStudent: CreateStudentUseCase,
    private readonly findStudentById: FindStudentByIdUseCase,
    private readonly listStudents: ListStudentsUseCase,
  ) {}

  @Post()
  create(@Body() dto: CreateStudentDto) {
    return this.createStudent.execute(
      dto.firstName,
      dto.secondName,
      dto.lastName,
      dto.maternalLastName,
    );
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.findStudentById.execute(id);
  }

  @Get()
  list() {
    return this.listStudents.execute();
  }
}
