import { Injectable } from '@nestjs/common';
import { Prop } from '@nestjs/mongoose/dist/decorators/prop.decorator';


export class Player {
    id: number;

    @Prop()
    firstName: string;

    @Prop()
    lastName: string;
    
}
