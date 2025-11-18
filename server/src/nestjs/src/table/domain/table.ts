import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import  { Player, PlayerSchema } from "../../player/domain/player";
import  {Document} from 'mongoose';

@Schema()
export class Table extends Document{

    @Prop({ type: PlayerSchema, default: null })
    winner: Player | null;

}

export const TournamentSchema = SchemaFactory.createForClass(Table);