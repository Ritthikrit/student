import { Injectable } from '@nestjs/common';

@Injectable()
export class UtilityService {
    shareFunc() {
        return {
            name: "Ritthikrit",
            hobby: "Tennis",
            age: 19
        }
    }
}

