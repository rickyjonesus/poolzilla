import { Test, TestingModule } from '@nestjs/testing';
import { GameController } from './game.controller';
import { GameService } from '../../application/game.service';


describe('GameController', () => {
  let controller: GameController;

  beforeEach(async () => {
    const mockGameService = {
      getGames: jest.fn(),
      addGame: jest.fn(),
      updateGame: jest.fn(),
      deleteGame: jest.fn(),
      verifyGame: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [GameController],
      providers: [
        {
          provide: GameService,
          useValue: mockGameService,
        },
      ],
    }).compile();

    controller = module.get<GameController>(GameController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
