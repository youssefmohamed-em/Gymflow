import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { GymRole, Prisma } from '../generated/prisma/client';
import type { GymContext } from '../gyms/types/gym-context.interface';
import { PrismaService } from '../prisma/prisma.service';
import type { ChangeMemberStatusDto } from './dto/change-member-status.dto';
import type { CreateMemberDto } from './dto/create-member.dto';
import type { ListMembersDto } from './dto/list-members.dto';
import type { UpdateMemberDto } from './dto/update-member.dto';

const memberSelect = {
  id: true, gymId: true, firstName: true, lastName: true,
  email: true, phone: true, status: true, createdAt: true, updatedAt: true,
} satisfies Prisma.MemberSelect;

@Injectable()
export class MembersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(context: GymContext, dto: CreateMemberDto) {
    // Find: Gym and active staff membership were resolved by GymContextGuard.
    this.authorize(context);
    // Validate: DTO validation precedes this call; contact uniqueness is not a business rule.
    const data = this.profileData(dto);
    // Execute and return: ownership comes exclusively from the verified context.
    return this.prisma.member.create({
      data: { ...data, firstName: dto.firstName.trim(), lastName: dto.lastName.trim(), gymId: context.gymId },
      select: memberSelect,
    });
  }

  async list(context: GymContext, query: ListMembersDto) {
    this.authorize(context);
    const search = query.search?.trim();
    const where: Prisma.MemberWhereInput = {
      gymId: context.gymId,
      ...(query.status ? { status: query.status } : {}),
      ...(search ? { OR: ['firstName', 'lastName', 'email', 'phone'].map((field) => ({
        [field]: { contains: search, mode: 'insensitive' },
      })) } : {}),
    };
    // Find matching rows and total in the same snapshot; pagination has stable ordering.
    const [items, total] = await this.prisma.$transaction([
      this.prisma.member.findMany({
        where, select: memberSelect, orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        skip: (query.page - 1) * query.limit, take: query.limit,
      }),
      this.prisma.member.count({ where }),
    ], { isolationLevel: Prisma.TransactionIsolationLevel.RepeatableRead });
    return { items, total, page: query.page, limit: query.limit, totalPages: Math.ceil(total / query.limit) };
  }

  async get(context: GymContext, id: string) {
    this.authorize(context);
    return this.findMember(context, id);
  }

  async update(context: GymContext, id: string, dto: UpdateMemberDto) {
    this.authorize(context);
    // Find and validate before executing the tenant-scoped write.
    await this.findMember(context, id);
    const data = this.profileData(dto);
    if (Object.keys(data).length === 0) throw new BadRequestException('At least one profile field is required.');
    return this.updateMember(context, id, data);
  }

  async changeStatus(context: GymContext, id: string, dto: ChangeMemberStatusDto) {
    this.authorize(context, true);
    const member = await this.findMember(context, id);
    // Both existing statuses are permitted; repeated requests are idempotent.
    if (member.status === dto.status) return member;
    return this.updateMember(context, id, { status: dto.status });
  }

  private authorize(context: GymContext, statusChange = false): void {
    const allowed: GymRole[] = statusChange
      ? [GymRole.OWNER, GymRole.ADMIN, GymRole.MANAGER]
      : [GymRole.OWNER, GymRole.ADMIN, GymRole.MANAGER, GymRole.RECEPTIONIST];
    // A small Members policy, using only the role from verified Gym Context.
    // Future assigned-trainer access belongs here with a tenant-scoped assignment check.
    if (!allowed.includes(context.role)) throw new ForbiddenException('You cannot perform this member operation.');
  }

  private async findMember(context: GymContext, id: string) {
    const member = await this.prisma.member.findUnique({
      where: { id_gymId: { id, gymId: context.gymId } }, select: memberSelect,
    });
    if (!member) throw new NotFoundException('Member not found.');
    return member;
  }

  private profileData(dto: UpdateMemberDto) {
    return {
      ...(dto.firstName !== undefined ? { firstName: dto.firstName.trim() } : {}),
      ...(dto.lastName !== undefined ? { lastName: dto.lastName.trim() } : {}),
      ...(dto.email !== undefined ? { email: dto.email === null ? null : dto.email.trim().toLowerCase() } : {}),
      ...(dto.phone !== undefined ? { phone: dto.phone === null ? null : dto.phone.trim() } : {}),
    };
  }

  private async updateMember(context: GymContext, id: string, data: Prisma.MemberUpdateInput) {
    try {
      return await this.prisma.member.update({
        where: { id_gymId: { id, gymId: context.gymId } }, data, select: memberSelect,
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
        throw new NotFoundException('Member not found.');
      }
      throw error;
    }
  }
}

