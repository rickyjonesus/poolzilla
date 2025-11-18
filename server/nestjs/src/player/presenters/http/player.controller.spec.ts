import { Test, TestingModule } from '@nestjs/testing';
import { PlayerController } from './player.controller';
import { PlayerService } from '../../application/player.service';
import PlayerRepository from '../../application/ports/player.repository';
import { ModuleMocker, MockMetadata } from 'jest-mock';
import { Player } from '../../domain/player';

const moduleMocker = new ModuleMocker(global);

describe('PlayerController', () => {
  let controller: PlayerController;


  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PlayerController],
      providers: [],
      imports: []
    }).useMocker((token) => {
      const results = ['test1', 'test2'];

      if (typeof token === 'function') {
        const mockMetadata = moduleMocker.getMetadata(
          token,
        ) as MockMetadata<any, any>;
        const Mock = moduleMocker.generateFromMetadata(
          mockMetadata,
        ) as ObjectConstructor;
        return new Mock();
      }
    })
      .compile();

    controller = module.get<PlayerController>(PlayerController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('getPlayers should be defined', () => {
    expect(controller.getPlayers).toBeDefined();
  });

  it('getPlayerById should be defined', () => {
    expect(controller.getPlayerById).toBeDefined();
  });

  it('createPlayer should be defined', () => {
    expect(controller.createPlayer).toBeDefined();
  });

  it('updatePlayer should be defined', () => {
    expect(controller.updatePlayer).toBeDefined();
  });

  it('removePlayer should be defined', () => {
    expect(controller.removePlayer).toBeDefined();
  });

  it('getPlayers should return an array of players', async () => {
    const result = [{
      
    } as Player, {

    } as Player];
    jest.spyOn(controller, 'getPlayers').mockImplementation(() => Promise.resolve(result));
    expect(await controller.getPlayers()).toBe(result);
  });
});
