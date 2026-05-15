import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { PraticasService } from './praticas.service';
import { Pratica } from './schemas/pratica.schema';

describe('PraticasService', () => {
  let service: PraticasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PraticasService,
        {
          provide: getModelToken(Pratica.name),
          useValue: {
            create: jest.fn(),
            find: jest.fn(),
            countDocuments: jest.fn(),
            aggregate: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<PraticasService>(PraticasService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
