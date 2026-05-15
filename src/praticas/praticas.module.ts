import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PraticasController } from './praticas.controller';
import { PraticasService } from './praticas.service';
import { Pratica, PraticaSchema } from './schemas/pratica.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Pratica.name, schema: PraticaSchema }]),
  ],
  controllers: [PraticasController],
  providers: [PraticasService],
})
export class PraticasModule {}
