import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Document } from 'mongoose';
import { Address, AddressSchema } from './address';


@Schema()
export class Location extends Document {
    @Prop({ type: String, required: true })
    name: string;

    @Prop({ type: AddressSchema, required: true })
    address: Address;


}

export const LocationSchema = SchemaFactory.createForClass(Location);

export type LocationDocumentOverride = {

}

export type LocationDocument = HydratedDocument<Location> & LocationDocumentOverride;