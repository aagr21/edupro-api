import { Controller, UsePipes, ValidationPipe } from '@nestjs/common';

@Controller('schools')
@UsePipes(new ValidationPipe({ whitelist: true }))
export class SchoolsController {}
