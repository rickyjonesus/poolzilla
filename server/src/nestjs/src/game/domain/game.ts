 import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import type { Player } from "../../player/domain/player";

@Schema()
export class Game{


    @Prop()
    id: number;


    nextGame: Game | null;

    @Prop({ type: [{ type: Object }] })
    players: Player[];

    winner: Player | null;


}

export const GameSchema = SchemaFactory.createForClass(Game);