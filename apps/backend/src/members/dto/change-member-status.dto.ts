import { IsEnum } from 'class-validator';
import { MemberStatus } from '../../generated/prisma/client';

export class ChangeMemberStatusDto {
  @IsEnum(MemberStatus)
  status!: MemberStatus;
}

