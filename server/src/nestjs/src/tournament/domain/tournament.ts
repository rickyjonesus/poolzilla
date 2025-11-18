import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import  { Player, PlayerSchema } from "../../player/domain/player";
import  {Document} from 'mongoose';

@Schema()
export class Tournament extends Document{

    @Prop({ type: Number, required: true})
    maxPlayers: number;

    @Prop({ type: PlayerSchema, default: null })
    winner: Player | null;

    @Prop({ type: [PlayerSchema], default: null })
    players: Player[] | null;

    @Prop({ type: Date})
    starts: Date;

    @Prop({ type: Date, default: null })
    ends: Date | null;
}

export const TournamentSchema = SchemaFactory.createForClass(Tournament);