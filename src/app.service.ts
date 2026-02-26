import { Injectable } from '@nestjs/common';
import { version } from 'os';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World! HELLO HELLO';
  }

  getName(): string {
    return "Ritthikrit Tosakul";
  }

  getJson(): any {
    return {
      name: "Ritthikrit",
      lastName: "Tosakul",
      age: 19,
      version: process.env.API_VERSION,
    }
  }

  getShowJson(): any {
    return {
      name: "Ritthikrit",
      lastName: "Tosakul",
      age: 1999,
      version: process.env.API_VERSION,
      password: process.env.DB_PASSWORD,
    }
  }
}
