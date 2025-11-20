import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";
import { Table, TableSchema } from "./table";

@Schema()
export class TableReservation
    extends Document {

    @Prop({ type: String, required: true })
    player: string;

    @Prop({ type: TableSchema, required: true })
    table: Table;

    @Prop({ type: Date, required: true })
    reservationDate: Date;
}

export const TableReservationSchema = SchemaFactory.createForClass(TableReservation);