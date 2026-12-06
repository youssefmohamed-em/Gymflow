import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { GymsController } from './gyms.controller';
import { GymsService } from './gyms.service';
import { GymContextGuard } from './guards/gym-context.guard';

@Module({
  imports: [AuthModule],
  controllers: [GymsController],
  providers: [GymsService, GymContextGuard],
  exports: [GymsService, GymContextGuard],
})
export class GymsModule {}
