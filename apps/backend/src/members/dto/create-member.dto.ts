import { IsEmail, IsNotEmpty, IsString, Matches, MaxLength, ValidateIf } from 'class-validator';

export class CreateMemberDto {
  @IsString()
  @IsNotEmpty()
  @Matches(/\S/)
  @MaxLength(50)
  firstName!: string;

  @IsString()
  @IsNotEmpty()
  @Matches(/\S/)
  @MaxLength(50)
  lastName!: string;

  @ValidateIf((_object: unknown, value: unknown) => value !== undefined && value !== null)
  @IsEmail()
  @MaxLength(254)
  email?: string | null;

  @ValidateIf((_object: unknown, value: unknown) => value !== undefined && value !== null)
  @IsString()
  @Matches(/\S/)
  @MaxLength(20)
  phone?: string | null;
}

