import { Test, TestingModule } from '@nestjs/testing';
import { SightingsController } from './sightings.controller';

describe('SightingsController', () => {
  let controller: SightingsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SightingsController],
    }).compile();

    controller = module.get<SightingsController>(SightingsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
