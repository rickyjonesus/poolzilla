import { Test, TestingModule } from '@nestjs/testing';
import { TableController as TableController } from './table.controller';
import { TableService } from '../../application/table.service';

describe('TableController', () => {
  let controller: TableController;

  let mockTableService = {
    getTables: jest.fn(),
    reserveTable: jest.fn(),
  }
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TableController],
      providers: [
        {
          provide: TableService,
          useValue: mockTableService,
        },
      ],
    }).compile();

    controller = module.get<TableController>(TableController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
