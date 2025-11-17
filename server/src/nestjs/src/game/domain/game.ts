 import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument, Types } from 'mongoose';
import { PlayerSchema, type Player } from "../../player/domain/player";

@Schema()
export class Game{

    @Prop()
    id: number;

    @Prop({ type: mongoose.Schema.Types.ObjectId, default: null, ref: 'Game' })  
    nextGame: Game | null;

    @Prop({ type: [{ type: PlayerSchema }] })
    players: Player[];

    @Prop({ type: PlayerSchema, default: null })
    winner: Player | null;


}

export const GameSchema = SchemaFactory.createForClass(Game);

export type GameDocumentOverride = {
    nextGame: Types.Subdocument<Types.ObjectId> & Game;
    players: Types.Subdocument<Types.ObjectId> & Player[];
    winner: Types.Subdocument<Types.ObjectId> & Player; 
}

export type GameDocument = HydratedDocument<Game> & GameDocumentOverride;