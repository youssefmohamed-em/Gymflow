import { Matches } from 'class-validator';

export class MemberIdDto {
  @Matches(/^c[a-z0-9]{24}$/)
  id!: string;
}

