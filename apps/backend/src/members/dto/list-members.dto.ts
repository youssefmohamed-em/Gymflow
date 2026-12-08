import { Transform } from 'class-transformer';
import { IsEnum, IsInt, IsString, Max, MaxLength, Min, ValidateIf } from 'class-validator';
import { MemberStatus } from '../../generated/prisma/client';

const toInteger = ({ value }: { value: unknown }): unknown =>
  typeof value === 'string' && /^[0-9]+$/.test(value) ? Number(value) : value;

export class ListMembersDto {
  @Transform(toInteger)
  @IsInt()
  @Min(1)
  @Max(1000000)
  page: number = 1;

  @Transform(toInteger)
  @IsInt()
  @Min(1)
  @Max(100)
  limit: number = 20;

  @ValidateIf((_object: unknown, value: unknown) => value !== undefined)
  @IsString()
  @MaxLength(100)
  search?: string;

  @ValidateIf((_object: unknown, value: unknown) => value !== undefined)
  @IsEnum(MemberStatus)
  status?: MemberStatus;
}

