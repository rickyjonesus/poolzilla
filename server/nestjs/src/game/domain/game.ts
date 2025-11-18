import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types, Document } from 'mongoose';
import { PlayerSchema, type Player } from "../../player/domain/player";

import { Location, LocationSchema } from '../../location/domain/location';

@Schema()
export class Game extends Document{

    @Prop({ type: Types.ObjectId, default: null, ref: 'Game' })  
    nextGame: Game | null;

    @Prop({ type: [{ type: PlayerSchema }] })
    players: Player[];

    @Prop({ type: PlayerSchema, default: null })
    winner: Player | null;

    @Prop({ type: Date, default: null })
    starts: Date | null;

    @Prop({ type: LocationSchema, default: null })
    location: Location | null;

}

export const GameSchema = SchemaFactory.createForClass(Game);

export type GameDocumentOverride = {
    nextGame: Types.Subdocument<Types.ObjectId> & Game;
    players: Types.Subdocument<Types.ObjectId> & Player[];
    winner: Types.Subdocument<Types.ObjectId> & Player; 
}

export type GameDocument = HydratedDocument<Game> & GameDocumentOverride;