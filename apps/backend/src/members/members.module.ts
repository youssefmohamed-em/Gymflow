import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { GymsModule } from '../gyms/gyms.module';
import { MembersController } from './members.controller';
import { MembersService } from './members.service';

@Module({
  imports: [AuthModule, GymsModule],
  controllers: [MembersController],
  providers: [MembersService],
})
export class MembersModule {}

