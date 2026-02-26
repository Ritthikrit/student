import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Student } from './entities/student.entity';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';

@Injectable()
export class StudentService {
  constructor(
    @InjectModel(Student)
    private studentModel: typeof Student,
  ) { }

  async create(createStudentDto: CreateStudentDto) {
    return await this.studentModel.create(createStudentDto as Partial<Student>);
  }

  async findAll() {
    return await this.studentModel.findAll({
      order: [['id', 'DESC']],
    });
  }
  async findOne(id: number) {
    const student = await this.studentModel.findByPk(id);
    if (!student) throw new NotFoundException(`ไม่พบข้อมูล ID: ${id}`);
    return student;
  }

  async update(id: number, updateStudentDto: UpdateStudentDto) {
    const student = await this.findOne(id);
    return await student.update(updateStudentDto);
  }

  async remove(id: number) {
    const student = await this.findOne(id);
    await student.destroy();
    return { deleted: true };
  }
}