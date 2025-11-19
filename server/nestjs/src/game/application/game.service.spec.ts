import { Test, TestingModule } from '@nestjs/testing';
import { GameService } from './game.service';
import GameRepository from './ports/game.repository';
import { Game } from '../domain/game';
import { mock } from 'node:test';

describe('GameService', () => {
    let service: GameService;
    let repository: GameRepository;

    const mockGameRepository = {
        findAll: jest.fn(),
        create: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
        findById: jest.fn(),
    };

    beforeEach(async () => {


        const module: TestingModule = await Test.createTestingModule({
            providers: [
                GameService,
                {
                    provide: GameRepository,
                    useValue: mockGameRepository,
                }
            ],
        }).compile();

        service = module.get<GameService>(GameService);
        repository = module.get<GameRepository>(GameRepository);
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    describe('getGames', () => {
        it('should return an array of games', async () => {
            const result: Game[] = [{ id: '1', players: [] } as any];
            mockGameRepository.findAll.mockResolvedValue(result);

            expect(await service.getGames(10, 0)).toBe(result);
            expect(repository.findAll).toHaveBeenCalledWith(10, 0);
        });
    });

    describe('addGame', () => {
        it('should create a game if valid', async () => {
            const game: Game = { players: ['p1', 'p2'] } as any;
            mockGameRepository.create.mockResolvedValue(game);

            expect(await service.addGame(game)).toBe(game);
            expect(repository.create).toHaveBeenCalledWith(game);
        });

        it('should throw an error if less than 2 players', async () => {
            const game: Game = { players: ['p1'] } as any;
            await expect(service.addGame(game)).rejects.toThrow('A game must have at least 2 players');
        });
    });

    describe('updateGame', () => {
        it('should update a game if valid', async () => {
            const game: Game = { players: ['p1', 'p2'] } as any;
            mockGameRepository.update.mockResolvedValue(game);

            expect(await service.updateGame(game)).toBe(game);
            expect(repository.update).toHaveBeenCalledWith(game);
        });

        it('should throw an error if less than 2 players', async () => {
            const game: Game = { players: ['p1'] } as any;
            await expect(service.updateGame(game)).rejects.toThrow('A game must have at least 2 players');
        });
    });

    describe('deleteGame', () => {
        it('should delete a game', async () => {
            mockGameRepository.delete.mockResolvedValue(undefined);

            await service.deleteGame(1);
            expect(repository.delete).toHaveBeenCalledWith(1);
        });
    });
});
