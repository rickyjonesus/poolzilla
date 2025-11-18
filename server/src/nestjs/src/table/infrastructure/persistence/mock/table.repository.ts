import { Table } from '../../../domain/table';
import { Injectable } from '@nestjs/common';
import TableRepository from '../../../application/ports/table.repository';


@Injectable()
export class MockTableRepository extends TableRepository {
  findAll(): Promise<Table[]> {
    throw new Error('Method not implemented.');
  }

}
