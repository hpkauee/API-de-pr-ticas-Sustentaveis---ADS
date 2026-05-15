import { Test, TestingModule } from '@nestjs/testing';
import { PraticasController } from './praticas.controller';
import { PraticasService } from './praticas.service';

describe('PraticasController', () => {
  let controller: PraticasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PraticasController],
      providers: [
        {
          provide: PraticasService,
          useValue: {
            criar: jest.fn(),
            listarHistorico: jest.fn(),
            estatisticas: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<PraticasController>(PraticasController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
