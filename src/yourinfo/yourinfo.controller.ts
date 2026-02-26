import { Controller, Get } from '@nestjs/common';
import { YourinfoService } from './yourinfo.service';
import { UtilityService } from 'src/shared/utility/utility.service';
import { GlobalHelperService } from 'src/shared/global-helper/global-helper.service';

@Controller('yourinfo')
export class YourinfoController {
    constructor(private readonly yourinfoService: YourinfoService,
        private readonly utilityService: UtilityService,
        private readonly globalHelperService: GlobalHelperService
    ) { }

    @Get('/shared')
    shareFunc(): any {
        return this.utilityService.shareFunc();
    }

    @Get('/global')
    globalFunc(): any {
        return this.globalHelperService.globalFunc();
    }

    @Get()
    getInfo(): any {
        return this.yourinfoService.getInfo();
    }
}
