import type { GymContext } from '../gyms/types/gym-context.interface';
import { PrismaService } from '../prisma/prisma.service';
import type { ChangeMemberStatusDto } from './dto/change-member-status.dto';
import type { CreateMemberDto } from './dto/create-member.dto';
import type { ListMembersDto } from './dto/list-members.dto';
import type { UpdateMemberDto } from './dto/update-member.dto';
export declare class MembersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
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
    get(context: GymContext, id: string): Promise<{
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
    update(context: GymContext, id: string, dto: UpdateMemberDto): Promise<{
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
    changeStatus(context: GymContext, id: string, dto: ChangeMemberStatusDto): Promise<{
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
    private authorize;
    private findMember;
    private profileData;
    private updateMember;
}
