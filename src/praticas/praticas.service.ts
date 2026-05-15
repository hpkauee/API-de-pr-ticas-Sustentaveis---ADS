import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { TIPOS_PERMITIDOS } from './constants/tipos-praticas';
import { CriarPraticaDto } from './dto/criar-pratica.dto';
import { Pratica, PraticaDocument } from './schemas/pratica.schema';

type FiltrosHistorico = {
  nomeUsuario?: string;
  tipo?: string;
  dataInicial?: string;
  dataFinal?: string;
};

@Injectable()
export class PraticasService {
  constructor(
    @InjectModel(Pratica.name)
    private readonly praticaModel: Model<PraticaDocument>,
  ) {}

  async criar(dto: CriarPraticaDto) {
    if (!TIPOS_PERMITIDOS.includes(dto.tipo)) {
      throw new BadRequestException(
        'Tipo de prática sustentável não permitido.',
      );
    }

    return this.praticaModel.create({
      ...dto,
      data: new Date(dto.data),
    });
  }

  async listarHistorico(filtros: FiltrosHistorico) {
    const query: Record<string, any> = {};

    if (filtros.nomeUsuario) {
      query.nomeUsuario = filtros.nomeUsuario;
    }

    if (filtros.tipo) {
      query.tipo = filtros.tipo;
    }

    if (filtros.dataInicial || filtros.dataFinal) {
      query.data = {};

      if (filtros.dataInicial) {
        query.data.$gte = new Date(filtros.dataInicial);
      }

      if (filtros.dataFinal) {
        query.data.$lte = new Date(filtros.dataFinal);
      }
    }

    return this.praticaModel.find(query).sort({ data: -1 });
  }

  async estatisticas() {
    const totalGeral = await this.praticaModel.countDocuments();

    const totalPorTipo = await this.praticaModel.aggregate<{
      _id: string;
      total: number;
    }>([
      { $group: { _id: '$tipo', total: { $sum: 1 } } },
      { $sort: { total: -1 } },
    ]);

    const usuarioMaisAtivo = await this.praticaModel.aggregate<{
      _id: string;
      total: number;
    }>([
      { $group: { _id: '$nomeUsuario', total: { $sum: 1 } } },
      { $sort: { total: -1 } },
      { $limit: 1 },
    ]);

    const trintaDiasAtras = new Date();
    trintaDiasAtras.setDate(trintaDiasAtras.getDate() - 30);

    const totalUltimos30Dias = await this.praticaModel.countDocuments({
      data: { $gte: trintaDiasAtras },
    });

    return {
      tipoMaisRegistrado: totalPorTipo[0] ?? null,
      usuarioComMaisRegistros: usuarioMaisAtivo[0] ?? null,
      totalPorTipo,
      totalGeral,
      mediaDiariaUltimos30Dias: totalUltimos30Dias / 30,
    };
  }
}


