import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Customer } from './entities/customer.entity';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';

@Injectable()
export class CustomerService {
  constructor(
    @InjectModel(Customer)
    private customerModel: typeof Customer,
  ) { }

  async create(createCustomerDto: CreateCustomerDto) {
    return await this.customerModel.create(createCustomerDto as Partial<Customer>);
  }

  async findAll() {
    return await this.customerModel.findAll({
      order: [['id', 'DESC']],
    });
  }
  async findOne(id: number) {
    const customer = await this.customerModel.findByPk(id);
    if (!customer) throw new NotFoundException(`ไม่พบข้อมูล ID: ${id}`);
    return customer;
  }

  async update(id: number, updateCustomerDto: UpdateCustomerDto) {
    const customer = await this.findOne(id);
    return await customer.update(updateCustomerDto);
  }

  async remove(id: number) {
    const customer = await this.findOne(id);
    await customer.destroy();
    return { deleted: true };
  }
}