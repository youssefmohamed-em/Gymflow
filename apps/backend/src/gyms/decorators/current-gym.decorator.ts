import { createParamDecorator, ExecutionContext, InternalServerErrorException } from '@nestjs/common';
import type { GymContext, GymRequest } from '../types/gym-context.interface';

export const CurrentGym = createParamDecorator(
  (_data: unknown, context: ExecutionContext): GymContext => {
    const gym = context.switchToHttp().getRequest<GymRequest>().gymContext;
    if (!gym) throw new InternalServerErrorException('Verified gym context is missing.');
    return gym;
  },
);
