import { Controller, Get, Req, UnauthorizedException, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentGym } from './decorators/current-gym.decorator';
import { GymContextGuard } from './guards/gym-context.guard';
import { GymsService } from './gyms.service';
import type { GymContext, GymRequest } from './types/gym-context.interface';

@Controller('gyms')
@UseGuards(JwtAuthGuard)
export class GymsController {
  constructor(private readonly gymsService: GymsService) {}

  @Get('mine')
  getMyGyms(@Req() request: GymRequest) {
    if (!request.user) throw new UnauthorizedException('Authentication required.');
    return this.gymsService.getMyGyms(request.user.id);
  }

  @Get('current')
  @UseGuards(GymContextGuard)
  getCurrentGym(@CurrentGym() context: GymContext) {
    return this.gymsService.getCurrentGym(context);
  }
}
