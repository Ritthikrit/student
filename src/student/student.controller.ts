import { Controller, Get, Post, Body, Patch, Param, Delete, NotFoundException } from '@nestjs/common';
import { StudentService } from './student.service';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';

@Controller('student')
export class StudentController {
  constructor(private readonly studentService: StudentService) { }

  @Post()
  async create(@Body() createStudentDto: CreateStudentDto) {
    const createstudent = await this.studentService.create(createStudentDto);
    if (createstudent == null) {
      throw new NotFoundException('Not found Data!!!');
    }
    return createstudent;
  }

  @Get()
  async findAll() {
    const findstudent = await this.studentService.findAll();
    if (findstudent == null) {
      throw new NotFoundException('Not found Data!!!');
    }
    return findstudent;
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const findstudent = await this.studentService.findOne(+id);
    if (findstudent == null) {
      throw new NotFoundException('Not found Data!!!');
    }
    return findstudent;
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateStudentDto: UpdateStudentDto) {
    const updatestudent = await this.studentService.update(+id, updateStudentDto);
    if (updatestudent == null) {
      throw new NotFoundException('Not found Data!!!');
    }
    return updatestudent;
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const removestudent = await this.studentService.remove(+id);
    if (removestudent == null) {
      throw new NotFoundException('Not found Data!!!');
    }
    return removestudent;
  }
}
