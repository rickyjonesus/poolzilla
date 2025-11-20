import { Test, TestingModule } from '@nestjs/testing';
import { TableService } from './table.service';
import TableRepository from './ports/table.repository';
import { Table } from '../domain/table';
import { ReserveTableRequestModel } from '../presenters/http/models/reserveTable.request-model';

describe('TableService', () => {
    let service: TableService;
    let repository: TableRepository;

    const mockTableRepository = {
        findAll: jest.fn(),
    };

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                TableService,
                {
                    provide: TableRepository,
                    useValue: mockTableRepository,
                },
            ],
        }).compile();

        service = module.get<TableService>(TableService);
        repository = module.get<TableRepository>(TableRepository);
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    describe('getTables', () => {
        it('should return an array of tables', async () => {
            const result: Table[] = [{ id: '1', number: 1 } as any];
            mockTableRepository.findAll.mockResolvedValue(result);

            expect(await service.getTables()).toBe(result);
            expect(repository.findAll).toHaveBeenCalled();
        });
    });

    describe('reserveTable', () => {
        it('should throw an error', async () => {
            await expect(service.reserveTable("Riptidez", "Table 1", "test@test.com")).rejects.toThrow('Method not implemented.');
        });
    });
});
