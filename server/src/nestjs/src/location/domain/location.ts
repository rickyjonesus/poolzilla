import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types, Document } from 'mongoose';
import { PlayerSchema, type Player } from "../../player/domain/player";


@Schema()
export class Location extends Document{


}

export const LocationSchema = SchemaFactory.createForClass(Location);

export type LocationDocumentOverride = {

}

export type LocationDocument = HydratedDocument<Location> & LocationDocumentOverride;