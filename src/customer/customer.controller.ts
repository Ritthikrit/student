import { Controller, Get, Post, Body, Patch, Param, Delete, NotFoundException } from '@nestjs/common';
import { CustomerService } from './customer.service';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';

@Controller('customer')
export class CustomerController {
  constructor(private readonly customerService: CustomerService) { }

  @Post()
  async create(@Body() createCustomerDto: CreateCustomerDto) {
    const createcustomer = await this.customerService.create(createCustomerDto);
    if (createcustomer == null) {
      throw new NotFoundException('Not found Data!!!');
    }
    return createcustomer;
  }

  @Get()
  async findAll() {
    const findcustomer = await this.customerService.findAll();
    if (findcustomer == null) {
      throw new NotFoundException('Not found Data!!!');
    }
    return findcustomer;
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const findcustomer = await this.customerService.findOne(+id);
    if (findcustomer == null) {
      throw new NotFoundException('Not found Data!!!');
    }
    return findcustomer;
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateCustomerDto: UpdateCustomerDto) {
    const updatecustomer = await this.customerService.update(+id, updateCustomerDto);
    if (updatecustomer == null) {
      throw new NotFoundException('Not found Data!!!');
    }
    return updatecustomer;
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const removecustomer = await this.customerService.remove(+id);
    if (removecustomer == null) {
      throw new NotFoundException('Not found Data!!!');
    }
    return removecustomer;
  }
}
