import { CanActivate, ExecutionContext } from '@nestjs/common';
import { GymsService } from '../gyms.service';
export declare class GymContextGuard implements CanActivate {
    private readonly gymsService;
    constructor(gymsService: GymsService);
    canActivate(context: ExecutionContext): Promise<boolean>;
}
