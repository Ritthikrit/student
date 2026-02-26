import { Injectable } from '@nestjs/common';

@Injectable()
export class YourinfoService {
    getInfo() {
        return {
            name: "Ritthikrit",
            age: 19,
            hobby: "Piano"

        }
    }

}
