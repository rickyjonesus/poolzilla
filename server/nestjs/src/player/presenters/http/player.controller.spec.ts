import { Test, TestingModule } from '@nestjs/testing';
import { PlayerController } from './player.controller';
import { PlayerService } from '../../application/player.service';
import { Player } from '../../domain/player';

describe('PlayerController', () => {
  let controller: PlayerController;
  let mockPlayerService: {
    getPlayers: jest.Mock;
    getPlayerById: jest.Mock;
    createPlayer: jest.Mock;
    updatePlayer: jest.Mock;
    deletePlayer: jest.Mock;
  };

  beforeEach(async () => {
    mockPlayerService = {
      getPlayers: jest.fn(),
      getPlayerById: jest.fn(),
      createPlayer: jest.fn(),
      updatePlayer: jest.fn(),
      deletePlayer: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [PlayerController],
      providers: [{ provide: PlayerService, useValue: mockPlayerService }],
    }).compile();

    controller = module.get<PlayerController>(PlayerController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getPlayers', () => {
    it('getPlayers returns array and calls service', async () => {
      const result = [
        ({ firstName: 'A', lastName: 'One', email: 'a@e.com' } as unknown) as Player,
        ({ firstName: 'B', lastName: 'Two', email: 'b@e.com' } as unknown) as Player,
      ];
      mockPlayerService.getPlayers.mockResolvedValue(result);
      await expect(controller.getPlayers()).resolves.toBe(result);
      expect(mockPlayerService.getPlayers).toHaveBeenCalled();
    });

    it('getPlayerById returns player and calls service with id', async () => {
      const id = 'abc123';
      const result = ({ firstName: 'X', lastName: 'Y', email: 'x@y.com' } as unknown) as Player;
      mockPlayerService.getPlayerById.mockResolvedValue(result);
      await expect(controller.getPlayerById(id)).resolves.toBe(result);
      expect(mockPlayerService.getPlayerById).toHaveBeenCalledWith(id);
    });
  });

  it('createPlayer calls service and returns created player', async () => {
    const player = ({ firstName: 'Alice', lastName: 'L', email: 'alice@example.com' } as unknown) as Player;
    const created = ({ ...player, _id: '1' } as unknown) as Player;
    mockPlayerService.createPlayer.mockResolvedValue(created);
    await expect(controller.createPlayer(player)).resolves.toBe(created);
    expect(mockPlayerService.createPlayer).toHaveBeenCalledWith(player);
  });

  it('updatePlayer calls service and returns updated player', async () => {
    const player = ({ _id: '1', firstName: 'Bob', lastName: 'B', email: 'bob@example.com' } as unknown) as Player;
    mockPlayerService.updatePlayer.mockResolvedValue(player);
    await expect(controller.updatePlayer(player)).resolves.toBe(player);
    expect(mockPlayerService.updatePlayer).toHaveBeenCalledWith(player);
  });

  it('removePlayer calls service and returns result', async () => {
    const player = ({ _id: '1', firstName: 'Del', lastName: 'E', email: 'del@example.com' } as unknown) as Player;
    const res = { deleted: true } as any;
    mockPlayerService.deletePlayer.mockResolvedValue(res);
    await expect(controller.removePlayer(player.id)).resolves.toBe(res);
    expect(mockPlayerService.deletePlayer).toHaveBeenCalledWith(player.id);
  });
});
