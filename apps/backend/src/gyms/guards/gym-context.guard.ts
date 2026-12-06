import {
  BadRequestException,
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { GymsService } from '../gyms.service';
import type { GymRequest } from '../types/gym-context.interface';

@Injectable()
export class GymContextGuard implements CanActivate {
  constructor(private readonly gymsService: GymsService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<GymRequest>();
    delete request.gymContext;
    if (!request.user?.id) throw new UnauthorizedException('Authentication required.');

    const gymId = request.headers['x-gym-id'];
    if (gymId === undefined) throw new BadRequestException('X-Gym-Id is required.');
    // Prisma cuid() generates CUID v1: c followed by 24 lowercase alphanumeric characters.
    if (typeof gymId !== 'string' || !/^c[a-z0-9]{24}$/.test(gymId)) {
      throw new BadRequestException('X-Gym-Id must be a valid CUID.');
    }

    request.gymContext = await this.gymsService.resolveGymContext(request.user.id, gymId);
    return true;
  }
}
