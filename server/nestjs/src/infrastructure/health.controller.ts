import { Controller, Get, NotFoundException } from '@nestjs/common';

@Controller()
export class HealthController {
    constructor() { }

    @Get()
    throwException() {
        throw new NotFoundException('test');
    }
}
