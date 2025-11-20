import { Table } from '../../../domain/table';
import { Injectable } from '@nestjs/common';
import TableRepository from '../../../application/ports/table.repository';


@Injectable()
export class MockTableRepository extends TableRepository {
  findAll(): Promise<Table[]> {
    throw new Error('Method not implemented.');
  }

  findForLocation(_locationName: string): Promise<Table[]> {
    throw new Error('Method not implemented.');
  }

  delete(_locationName: string, _tableName: string): Promise<void> {
    throw new Error('Method not implemented.');
  }

  create(_table: Table): Promise<void> {
    throw new Error('Method not implemented.');
  }
}
