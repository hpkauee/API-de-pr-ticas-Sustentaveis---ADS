import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { CriarPraticaDto } from './dto/criar-pratica.dto';
import { PraticasService } from './praticas.service';

@Controller()
export class PraticasController {
  constructor(private readonly praticasService: PraticasService) {}

  @Post('pratica')
  criar(@Body() dto: CriarPraticaDto) {
    return this.praticasService.criar(dto);
  }

  @Get('historico')
  historico(
    @Query('nomeUsuario') nomeUsuario?: string,
    @Query('tipo') tipo?: string,
    @Query('dataInicial') dataInicial?: string,
    @Query('dataFinal') dataFinal?: string,
  ) {
    return this.praticasService.listarHistorico({
      nomeUsuario,
      tipo,
      dataInicial,
      dataFinal,
    });
  }

  @Get('estatisticas')
  estatisticas() {
    return this.praticasService.estatisticas();
  }
}
