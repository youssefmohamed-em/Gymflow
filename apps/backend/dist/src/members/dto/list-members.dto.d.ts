import { MemberStatus } from '../../generated/prisma/client';
export declare class ListMembersDto {
    page: number;
    limit: number;
    search?: string;
    status?: MemberStatus;
}
