import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductModule } from './product/product.module';
import { UtilityModule } from './shared/utility/utility.module';
import { GlobalHelperModule } from './shared/global-helper/global-helper.module';
import { YourinfoModule } from './yourinfo/yourinfo.module';
import { CustomerModule } from './customer/customer.module';
import { StudentModule } from './student/student.module';
import { ConfigModule } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize'; // 1. เพิ่มการ Import นี้เข้าไป
import { Dialect } from 'sequelize';
import { Customer } from './customer/entities/customer.entity';

@Module({
  imports: [
    ConfigModule.forRoot(),
    // 2. เพิ่มการตั้งค่า Sequelize ตรงนี้
    SequelizeModule.forRoot({
      dialect: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres', // เปลี่ยนจาก 'nt' เป็น 'postgres' ตามใน DBeaver
      password: 'admin', // ตรวจสอบรหัสให้ถูกต้อง
      database: 'postgres', // ชื่อ DB ต้องตรงกับใน DBeaver
      autoLoadModels: true,
      synchronize: true, // ตัวนี้จะสร้างตาราง customers ให้ทันทีเมื่อเชื่อมต่อสำเร็จ
    }),
    ProductModule,
    UtilityModule,
    GlobalHelperModule,
    YourinfoModule,
    CustomerModule,
    StudentModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }