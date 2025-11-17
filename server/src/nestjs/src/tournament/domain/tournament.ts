import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import  { Player, PlayerSchema } from "../../player/domain/player";
import  {Document} from 'mongoose';

@Schema()
export class Tournament extends Document{

    @Prop({ type: PlayerSchema, default: null })
    winner: Player | null;

}

export const TournamentSchema = SchemaFactory.createForClass(Tournament);