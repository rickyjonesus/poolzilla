
import { IsOptional, IsPositive } from 'class-validator';

export class PaginationRequestModel{
  @IsOptional()
  @IsPositive()
  limit: number;

  @IsOptional()
  @IsPositive()
  offset: number;

}