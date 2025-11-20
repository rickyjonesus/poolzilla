import { Table } from "../../domain/table";

export default abstract class TableRepository {
    abstract findAll(): Promise<Table[]>;
    abstract findForLocation(locationName: string): Promise<Table[]>;
    abstract delete(locationName: string, tableName: string): Promise<void>;
    abstract create(table: Table): Promise<void>;
}
