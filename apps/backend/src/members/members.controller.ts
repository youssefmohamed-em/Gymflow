import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentGym } from '../gyms/decorators/current-gym.decorator';
import { GymContextGuard } from '../gyms/guards/gym-context.guard';
import type { GymContext } from '../gyms/types/gym-context.interface';
import { ChangeMemberStatusDto } from './dto/change-member-status.dto';
import { CreateMemberDto } from './dto/create-member.dto';
import { ListMembersDto } from './dto/list-members.dto';
import { MemberIdDto } from './dto/member-id.dto';
import { UpdateMemberDto } from './dto/update-member.dto';
import { MembersService } from './members.service';

@Controller('members')
@UseGuards(JwtAuthGuard, GymContextGuard)
export class MembersController {
  constructor(private readonly members: MembersService) {}

  @Post()
  create(@CurrentGym() context: GymContext, @Body() dto: CreateMemberDto) {
    return this.members.create(context, dto);
  }

  @Get()
  list(@CurrentGym() context: GymContext, @Query() query: ListMembersDto) {
    return this.members.list(context, query);
  }

  @Get(':id')
  get(@CurrentGym() context: GymContext, @Param() params: MemberIdDto) {
    return this.members.get(context, params.id);
  }

  @Patch(':id')
  update(@CurrentGym() context: GymContext, @Param() params: MemberIdDto, @Body() dto: UpdateMemberDto) {
    return this.members.update(context, params.id, dto);
  }

  @Patch(':id/status')
  changeStatus(@CurrentGym() context: GymContext, @Param() params: MemberIdDto, @Body() dto: ChangeMemberStatusDto) {
    return this.members.changeStatus(context, params.id, dto);
  }
}

