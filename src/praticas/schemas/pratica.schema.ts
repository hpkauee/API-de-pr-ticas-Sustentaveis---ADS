import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type PraticaDocument = HydratedDocument<Pratica>;

@Schema({ timestamps: true })
export class Pratica {
  @Prop({ required: true })
  nomeUsuario: string;

  @Prop({ required: true })
  tipo: string;

  @Prop({ required: true })
  data: Date;

  @Prop()
  descricao?: string;
}

export const PraticaSchema = SchemaFactory.createForClass(Pratica);