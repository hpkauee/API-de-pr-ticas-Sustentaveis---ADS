import { IsDateString, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CriarPraticaDto {
  @IsString()
  @IsNotEmpty()
  nomeUsuario: string;

  @IsString()
  @IsNotEmpty()
  tipo: string;

  @IsDateString()
  data: string;

  @IsString()
  @IsOptional()
  descricao?: string;
}