import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";



@Schema()
export class Address {
    @Prop({ type: String, required: true })
    address: string;
    @Prop({ type: String, required: true })
    city: string;
    @Prop({ type: String, required: true })
    state: string;
    @Prop({ type: String, required: true })
    country: string;
    @Prop({ type: String, required: true })
    zipCode: string;
}

export const AddressSchema = SchemaFactory.createForClass(Address);