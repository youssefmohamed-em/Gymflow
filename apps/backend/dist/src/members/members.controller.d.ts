import type { GymContext } from '../gyms/types/gym-context.interface';
import { ChangeMemberStatusDto } from './dto/change-member-status.dto';
import { CreateMemberDto } from './dto/create-member.dto';
import { ListMembersDto } from './dto/list-members.dto';
import { MemberIdDto } from './dto/member-id.dto';
import { UpdateMemberDto } from './dto/update-member.dto';
import { MembersService } from './members.service';
export declare class MembersController {
    private readonly members;
    constructor(members: MembersService);
    create(context: GymContext, dto: CreateMemberDto): Promise<{
        id: string;
        email: string | null;
        firstName: string;
        lastName: string;
        phone: string | null;
        status: import("../generated/prisma/enums").MemberStatus;
        createdAt: Date;
        updatedAt: Date;
        gymId: string;
    }>;
    list(context: GymContext, query: ListMembersDto): Promise<{
        items: {
            id: string;
            email: string | null;
            firstName: string;
            lastName: string;
            phone: string | null;
            status: import("../generated/prisma/enums").MemberStatus;
            createdAt: Date;
            updatedAt: Date;
            gymId: string;
        }[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    get(context: GymContext, params: MemberIdDto): Promise<{
        id: string;
        email: string | null;
        firstName: string;
        lastName: string;
        phone: string | null;
        status: import("../generated/prisma/enums").MemberStatus;
        createdAt: Date;
        updatedAt: Date;
        gymId: string;
    }>;
    update(context: GymContext, params: MemberIdDto, dto: UpdateMemberDto): Promise<{
        id: string;
        email: string | null;
        firstName: string;
        lastName: string;
        phone: string | null;
        status: import("../generated/prisma/enums").MemberStatus;
        createdAt: Date;
        updatedAt: Date;
        gymId: string;
    }>;
    changeStatus(context: GymContext, params: MemberIdDto, dto: ChangeMemberStatusDto): Promise<{
        id: string;
        email: string | null;
        firstName: string;
        lastName: string;
        phone: string | null;
        status: import("../generated/prisma/enums").MemberStatus;
        createdAt: Date;
        updatedAt: Date;
        gymId: string;
    }>;
}
