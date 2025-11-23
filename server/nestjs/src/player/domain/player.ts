import { SchemaFactory, Schema } from '@nestjs/mongoose';
import { Prop } from '@nestjs/mongoose/dist/decorators/prop.decorator';
import { HydratedDocument } from 'mongoose';

export type PlayerDocument = HydratedDocument<Player>;

@Schema()
export class Player {

    @Prop()
    id: string;

    @Prop()
    firstName: string;

    @Prop()
    lastName: string;

    @Prop()
    email: string;
    constructor(firstName: string, lastName: string, email: string) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
    }

}

export const PlayerSchema = SchemaFactory.createForClass(Player);