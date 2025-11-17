import { Injectable } from '@nestjs/common';
import { SchemaFactory,Schema } from '@nestjs/mongoose';
import { Prop } from '@nestjs/mongoose/dist/decorators/prop.decorator';
import { HydratedDocument  } from 'mongoose';

export type PlayerDocument = HydratedDocument<Player>;

@Schema()
export class Player {
    id: number;

    @Prop()
    firstName: string;

    @Prop()
    lastName: string;

    @Prop()
    email: string;

}

export const PlayerSchema = SchemaFactory.createForClass(Player);