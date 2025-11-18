import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import  { Player, PlayerSchema } from "../../player/domain/player";
import  {Document} from 'mongoose';
import { Location, LocationSchema } from "../../location/domain/location";

@Schema()
export class Table extends Document{

    @Prop({ type: String, required: true })
    name: string;
    
    @Prop({ type: LocationSchema, default: null })
    location: Location | null;

}

export const TableSchema = SchemaFactory.createForClass(Table);