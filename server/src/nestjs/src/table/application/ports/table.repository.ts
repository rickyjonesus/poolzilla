import { Table } from "../../domain/table";

export default abstract class TableRepository {
    abstract findAll(): Promise<Table[]>;
}
 