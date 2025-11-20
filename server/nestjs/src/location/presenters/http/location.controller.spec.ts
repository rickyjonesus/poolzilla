import { Test, TestingModule } from '@nestjs/testing';
import { LocationController } from './location.controller';
import { LocationService } from '../../application/location.service';


describe('LocationController', () => {
  let controller: LocationController;
  const mockLocationService = {
    updateLocation: jest.fn().mockResolvedValue({}),
    deleteLocation: jest.fn().mockResolvedValue({}),
    getLocationById: jest.fn().mockResolvedValue({}),
    getLocations: jest.fn().mockResolvedValue([]),
    addLocation: jest.fn().mockResolvedValue({}),
  };
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LocationController],
      providers: [{ provide: LocationService, useValue: mockLocationService }],
    }).compile();

    controller = module.get<LocationController>(LocationController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('createLocation', () => {
    it('should create a location', () => {
      expect(controller.registerLocation({} as any)).resolves.toEqual({});
    });
  });

  describe('updateLocation', () => {
    it('should update a location', () => {
      expect(controller.updateLocation({} as any)).resolves.toEqual({});
    });
  });

  describe('deleteLocation', () => {
    it('should delete a location', () => {
      expect(controller.removeLocation({} as any)).resolves.toEqual({} as any);
    });
  });

  describe('getLocationById', () => {
    it('should get a location by id', () => {
      expect(controller.getLocationById({} as any)).resolves.toEqual({} as any);
    });
  });

  describe('getLocations', () => {
    it('should get all locations', () => {
      expect(controller.getLocations()).resolves.toEqual([]);
    });
  });
});
