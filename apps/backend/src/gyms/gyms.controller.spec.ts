/// <reference types="jest" />
import { Test } from '@nestjs/testing';
import { GymMembershipStatus, GymRole, GymStatus } from '../generated/prisma/client';
import { GymsController } from './gyms.controller';
import { GymsService } from './gyms.service';
import type { GymContext, GymRequest } from './types/gym-context.interface';

describe('GymsController', () => {
  const service = { getMyGyms: jest.fn(), getCurrentGym: jest.fn() };
  let controller: GymsController;
  beforeEach(async () => {
    jest.resetAllMocks();
    const module = await Test.createTestingModule({ controllers: [GymsController],
      providers: [{ provide: GymsService, useValue: service }] }).compile();
    controller = module.get(GymsController);
  });
  it('uses request.user for mine', async () => {
    const response = [{ gym: { id: 'gym-1' } }];
    service.getMyGyms.mockResolvedValue(response);
    expect(await controller.getMyGyms({ user: { id: 'user-1' } } as GymRequest)).toBe(response);
    expect(service.getMyGyms).toHaveBeenCalledWith('user-1');
  });
  it('passes the verified current context to the service', async () => {
    const context: GymContext = { gymId: 'gym-1', userId: 'user-1', membershipId: 'membership-1',
      role: GymRole.OWNER, membershipStatus: GymMembershipStatus.ACTIVE, gymStatus: GymStatus.ACTIVE };
    const response = { gym: { id: context.gymId } };
    service.getCurrentGym.mockResolvedValue(response);
    expect(await controller.getCurrentGym(context)).toBe(response);
    expect(service.getCurrentGym).toHaveBeenCalledWith(context);
  });
});
