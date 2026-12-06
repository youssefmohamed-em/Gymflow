import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type GymModel = runtime.Types.Result.DefaultSelection<Prisma.$GymPayload>;
export type AggregateGym = {
    _count: GymCountAggregateOutputType | null;
    _min: GymMinAggregateOutputType | null;
    _max: GymMaxAggregateOutputType | null;
};
export type GymMinAggregateOutputType = {
    id: string | null;
    name: string | null;
    slug: string | null;
    email: string | null;
    phone: string | null;
    status: $Enums.GymStatus | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type GymMaxAggregateOutputType = {
    id: string | null;
    name: string | null;
    slug: string | null;
    email: string | null;
    phone: string | null;
    status: $Enums.GymStatus | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type GymCountAggregateOutputType = {
    id: number;
    name: number;
    slug: number;
    email: number;
    phone: number;
    status: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type GymMinAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
    email?: true;
    phone?: true;
    status?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type GymMaxAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
    email?: true;
    phone?: true;
    status?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type GymCountAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
    email?: true;
    phone?: true;
    status?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type GymAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GymWhereInput;
    orderBy?: Prisma.GymOrderByWithRelationInput | Prisma.GymOrderByWithRelationInput[];
    cursor?: Prisma.GymWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | GymCountAggregateInputType;
    _min?: GymMinAggregateInputType;
    _max?: GymMaxAggregateInputType;
};
export type GetGymAggregateType<T extends GymAggregateArgs> = {
    [P in keyof T & keyof AggregateGym]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateGym[P]> : Prisma.GetScalarType<T[P], AggregateGym[P]>;
};
export type GymGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GymWhereInput;
    orderBy?: Prisma.GymOrderByWithAggregationInput | Prisma.GymOrderByWithAggregationInput[];
    by: Prisma.GymScalarFieldEnum[] | Prisma.GymScalarFieldEnum;
    having?: Prisma.GymScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: GymCountAggregateInputType | true;
    _min?: GymMinAggregateInputType;
    _max?: GymMaxAggregateInputType;
};
export type GymGroupByOutputType = {
    id: string;
    name: string;
    slug: string;
    email: string | null;
    phone: string | null;
    status: $Enums.GymStatus;
    createdAt: Date;
    updatedAt: Date;
    _count: GymCountAggregateOutputType | null;
    _min: GymMinAggregateOutputType | null;
    _max: GymMaxAggregateOutputType | null;
};
export type GetGymGroupByPayload<T extends GymGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<GymGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof GymGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], GymGroupByOutputType[P]> : Prisma.GetScalarType<T[P], GymGroupByOutputType[P]>;
}>>;
export type GymWhereInput = {
    AND?: Prisma.GymWhereInput | Prisma.GymWhereInput[];
    OR?: Prisma.GymWhereInput[];
    NOT?: Prisma.GymWhereInput | Prisma.GymWhereInput[];
    id?: Prisma.StringFilter<"Gym"> | string;
    name?: Prisma.StringFilter<"Gym"> | string;
    slug?: Prisma.StringFilter<"Gym"> | string;
    email?: Prisma.StringNullableFilter<"Gym"> | string | null;
    phone?: Prisma.StringNullableFilter<"Gym"> | string | null;
    status?: Prisma.EnumGymStatusFilter<"Gym"> | $Enums.GymStatus;
    createdAt?: Prisma.DateTimeFilter<"Gym"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Gym"> | Date | string;
    memberships?: Prisma.GymMembershipListRelationFilter;
    branches?: Prisma.BranchListRelationFilter;
    members?: Prisma.MemberListRelationFilter;
    membershipPlans?: Prisma.MembershipPlanListRelationFilter;
};
export type GymOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    email?: Prisma.SortOrderInput | Prisma.SortOrder;
    phone?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    memberships?: Prisma.GymMembershipOrderByRelationAggregateInput;
    branches?: Prisma.BranchOrderByRelationAggregateInput;
    members?: Prisma.MemberOrderByRelationAggregateInput;
    membershipPlans?: Prisma.MembershipPlanOrderByRelationAggregateInput;
};
export type GymWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    slug?: string;
    AND?: Prisma.GymWhereInput | Prisma.GymWhereInput[];
    OR?: Prisma.GymWhereInput[];
    NOT?: Prisma.GymWhereInput | Prisma.GymWhereInput[];
    name?: Prisma.StringFilter<"Gym"> | string;
    email?: Prisma.StringNullableFilter<"Gym"> | string | null;
    phone?: Prisma.StringNullableFilter<"Gym"> | string | null;
    status?: Prisma.EnumGymStatusFilter<"Gym"> | $Enums.GymStatus;
    createdAt?: Prisma.DateTimeFilter<"Gym"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Gym"> | Date | string;
    memberships?: Prisma.GymMembershipListRelationFilter;
    branches?: Prisma.BranchListRelationFilter;
    members?: Prisma.MemberListRelationFilter;
    membershipPlans?: Prisma.MembershipPlanListRelationFilter;
}, "id" | "slug">;
export type GymOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    email?: Prisma.SortOrderInput | Prisma.SortOrder;
    phone?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.GymCountOrderByAggregateInput;
    _max?: Prisma.GymMaxOrderByAggregateInput;
    _min?: Prisma.GymMinOrderByAggregateInput;
};
export type GymScalarWhereWithAggregatesInput = {
    AND?: Prisma.GymScalarWhereWithAggregatesInput | Prisma.GymScalarWhereWithAggregatesInput[];
    OR?: Prisma.GymScalarWhereWithAggregatesInput[];
    NOT?: Prisma.GymScalarWhereWithAggregatesInput | Prisma.GymScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Gym"> | string;
    name?: Prisma.StringWithAggregatesFilter<"Gym"> | string;
    slug?: Prisma.StringWithAggregatesFilter<"Gym"> | string;
    email?: Prisma.StringNullableWithAggregatesFilter<"Gym"> | string | null;
    phone?: Prisma.StringNullableWithAggregatesFilter<"Gym"> | string | null;
    status?: Prisma.EnumGymStatusWithAggregatesFilter<"Gym"> | $Enums.GymStatus;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Gym"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Gym"> | Date | string;
};
export type GymCreateInput = {
    id?: string;
    name: string;
    slug: string;
    email?: string | null;
    phone?: string | null;
    status?: $Enums.GymStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    memberships?: Prisma.GymMembershipCreateNestedManyWithoutGymInput;
    branches?: Prisma.BranchCreateNestedManyWithoutGymInput;
    members?: Prisma.MemberCreateNestedManyWithoutGymInput;
    membershipPlans?: Prisma.MembershipPlanCreateNestedManyWithoutGymInput;
};
export type GymUncheckedCreateInput = {
    id?: string;
    name: string;
    slug: string;
    email?: string | null;
    phone?: string | null;
    status?: $Enums.GymStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    memberships?: Prisma.GymMembershipUncheckedCreateNestedManyWithoutGymInput;
    branches?: Prisma.BranchUncheckedCreateNestedManyWithoutGymInput;
    members?: Prisma.MemberUncheckedCreateNestedManyWithoutGymInput;
    membershipPlans?: Prisma.MembershipPlanUncheckedCreateNestedManyWithoutGymInput;
};
export type GymUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumGymStatusFieldUpdateOperationsInput | $Enums.GymStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memberships?: Prisma.GymMembershipUpdateManyWithoutGymNestedInput;
    branches?: Prisma.BranchUpdateManyWithoutGymNestedInput;
    members?: Prisma.MemberUpdateManyWithoutGymNestedInput;
    membershipPlans?: Prisma.MembershipPlanUpdateManyWithoutGymNestedInput;
};
export type GymUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumGymStatusFieldUpdateOperationsInput | $Enums.GymStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memberships?: Prisma.GymMembershipUncheckedUpdateManyWithoutGymNestedInput;
    branches?: Prisma.BranchUncheckedUpdateManyWithoutGymNestedInput;
    members?: Prisma.MemberUncheckedUpdateManyWithoutGymNestedInput;
    membershipPlans?: Prisma.MembershipPlanUncheckedUpdateManyWithoutGymNestedInput;
};
export type GymCreateManyInput = {
    id?: string;
    name: string;
    slug: string;
    email?: string | null;
    phone?: string | null;
    status?: $Enums.GymStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type GymUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumGymStatusFieldUpdateOperationsInput | $Enums.GymStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type GymUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumGymStatusFieldUpdateOperationsInput | $Enums.GymStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type GymCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type GymMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type GymMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type GymScalarRelationFilter = {
    is?: Prisma.GymWhereInput;
    isNot?: Prisma.GymWhereInput;
};
export type EnumGymStatusFieldUpdateOperationsInput = {
    set?: $Enums.GymStatus;
};
export type GymCreateNestedOneWithoutMembershipsInput = {
    create?: Prisma.XOR<Prisma.GymCreateWithoutMembershipsInput, Prisma.GymUncheckedCreateWithoutMembershipsInput>;
    connectOrCreate?: Prisma.GymCreateOrConnectWithoutMembershipsInput;
    connect?: Prisma.GymWhereUniqueInput;
};
export type GymUpdateOneRequiredWithoutMembershipsNestedInput = {
    create?: Prisma.XOR<Prisma.GymCreateWithoutMembershipsInput, Prisma.GymUncheckedCreateWithoutMembershipsInput>;
    connectOrCreate?: Prisma.GymCreateOrConnectWithoutMembershipsInput;
    upsert?: Prisma.GymUpsertWithoutMembershipsInput;
    connect?: Prisma.GymWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.GymUpdateToOneWithWhereWithoutMembershipsInput, Prisma.GymUpdateWithoutMembershipsInput>, Prisma.GymUncheckedUpdateWithoutMembershipsInput>;
};
export type GymCreateNestedOneWithoutBranchesInput = {
    create?: Prisma.XOR<Prisma.GymCreateWithoutBranchesInput, Prisma.GymUncheckedCreateWithoutBranchesInput>;
    connectOrCreate?: Prisma.GymCreateOrConnectWithoutBranchesInput;
    connect?: Prisma.GymWhereUniqueInput;
};
export type GymUpdateOneRequiredWithoutBranchesNestedInput = {
    create?: Prisma.XOR<Prisma.GymCreateWithoutBranchesInput, Prisma.GymUncheckedCreateWithoutBranchesInput>;
    connectOrCreate?: Prisma.GymCreateOrConnectWithoutBranchesInput;
    upsert?: Prisma.GymUpsertWithoutBranchesInput;
    connect?: Prisma.GymWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.GymUpdateToOneWithWhereWithoutBranchesInput, Prisma.GymUpdateWithoutBranchesInput>, Prisma.GymUncheckedUpdateWithoutBranchesInput>;
};
export type GymCreateNestedOneWithoutMembersInput = {
    create?: Prisma.XOR<Prisma.GymCreateWithoutMembersInput, Prisma.GymUncheckedCreateWithoutMembersInput>;
    connectOrCreate?: Prisma.GymCreateOrConnectWithoutMembersInput;
    connect?: Prisma.GymWhereUniqueInput;
};
export type GymUpdateOneRequiredWithoutMembersNestedInput = {
    create?: Prisma.XOR<Prisma.GymCreateWithoutMembersInput, Prisma.GymUncheckedCreateWithoutMembersInput>;
    connectOrCreate?: Prisma.GymCreateOrConnectWithoutMembersInput;
    upsert?: Prisma.GymUpsertWithoutMembersInput;
    connect?: Prisma.GymWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.GymUpdateToOneWithWhereWithoutMembersInput, Prisma.GymUpdateWithoutMembersInput>, Prisma.GymUncheckedUpdateWithoutMembersInput>;
};
export type GymCreateNestedOneWithoutMembershipPlansInput = {
    create?: Prisma.XOR<Prisma.GymCreateWithoutMembershipPlansInput, Prisma.GymUncheckedCreateWithoutMembershipPlansInput>;
    connectOrCreate?: Prisma.GymCreateOrConnectWithoutMembershipPlansInput;
    connect?: Prisma.GymWhereUniqueInput;
};
export type GymUpdateOneRequiredWithoutMembershipPlansNestedInput = {
    create?: Prisma.XOR<Prisma.GymCreateWithoutMembershipPlansInput, Prisma.GymUncheckedCreateWithoutMembershipPlansInput>;
    connectOrCreate?: Prisma.GymCreateOrConnectWithoutMembershipPlansInput;
    upsert?: Prisma.GymUpsertWithoutMembershipPlansInput;
    connect?: Prisma.GymWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.GymUpdateToOneWithWhereWithoutMembershipPlansInput, Prisma.GymUpdateWithoutMembershipPlansInput>, Prisma.GymUncheckedUpdateWithoutMembershipPlansInput>;
};
export type GymCreateWithoutMembershipsInput = {
    id?: string;
    name: string;
    slug: string;
    email?: string | null;
    phone?: string | null;
    status?: $Enums.GymStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    branches?: Prisma.BranchCreateNestedManyWithoutGymInput;
    members?: Prisma.MemberCreateNestedManyWithoutGymInput;
    membershipPlans?: Prisma.MembershipPlanCreateNestedManyWithoutGymInput;
};
export type GymUncheckedCreateWithoutMembershipsInput = {
    id?: string;
    name: string;
    slug: string;
    email?: string | null;
    phone?: string | null;
    status?: $Enums.GymStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    branches?: Prisma.BranchUncheckedCreateNestedManyWithoutGymInput;
    members?: Prisma.MemberUncheckedCreateNestedManyWithoutGymInput;
    membershipPlans?: Prisma.MembershipPlanUncheckedCreateNestedManyWithoutGymInput;
};
export type GymCreateOrConnectWithoutMembershipsInput = {
    where: Prisma.GymWhereUniqueInput;
    create: Prisma.XOR<Prisma.GymCreateWithoutMembershipsInput, Prisma.GymUncheckedCreateWithoutMembershipsInput>;
};
export type GymUpsertWithoutMembershipsInput = {
    update: Prisma.XOR<Prisma.GymUpdateWithoutMembershipsInput, Prisma.GymUncheckedUpdateWithoutMembershipsInput>;
    create: Prisma.XOR<Prisma.GymCreateWithoutMembershipsInput, Prisma.GymUncheckedCreateWithoutMembershipsInput>;
    where?: Prisma.GymWhereInput;
};
export type GymUpdateToOneWithWhereWithoutMembershipsInput = {
    where?: Prisma.GymWhereInput;
    data: Prisma.XOR<Prisma.GymUpdateWithoutMembershipsInput, Prisma.GymUncheckedUpdateWithoutMembershipsInput>;
};
export type GymUpdateWithoutMembershipsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumGymStatusFieldUpdateOperationsInput | $Enums.GymStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    branches?: Prisma.BranchUpdateManyWithoutGymNestedInput;
    members?: Prisma.MemberUpdateManyWithoutGymNestedInput;
    membershipPlans?: Prisma.MembershipPlanUpdateManyWithoutGymNestedInput;
};
export type GymUncheckedUpdateWithoutMembershipsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumGymStatusFieldUpdateOperationsInput | $Enums.GymStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    branches?: Prisma.BranchUncheckedUpdateManyWithoutGymNestedInput;
    members?: Prisma.MemberUncheckedUpdateManyWithoutGymNestedInput;
    membershipPlans?: Prisma.MembershipPlanUncheckedUpdateManyWithoutGymNestedInput;
};
export type GymCreateWithoutBranchesInput = {
    id?: string;
    name: string;
    slug: string;
    email?: string | null;
    phone?: string | null;
    status?: $Enums.GymStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    memberships?: Prisma.GymMembershipCreateNestedManyWithoutGymInput;
    members?: Prisma.MemberCreateNestedManyWithoutGymInput;
    membershipPlans?: Prisma.MembershipPlanCreateNestedManyWithoutGymInput;
};
export type GymUncheckedCreateWithoutBranchesInput = {
    id?: string;
    name: string;
    slug: string;
    email?: string | null;
    phone?: string | null;
    status?: $Enums.GymStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    memberships?: Prisma.GymMembershipUncheckedCreateNestedManyWithoutGymInput;
    members?: Prisma.MemberUncheckedCreateNestedManyWithoutGymInput;
    membershipPlans?: Prisma.MembershipPlanUncheckedCreateNestedManyWithoutGymInput;
};
export type GymCreateOrConnectWithoutBranchesInput = {
    where: Prisma.GymWhereUniqueInput;
    create: Prisma.XOR<Prisma.GymCreateWithoutBranchesInput, Prisma.GymUncheckedCreateWithoutBranchesInput>;
};
export type GymUpsertWithoutBranchesInput = {
    update: Prisma.XOR<Prisma.GymUpdateWithoutBranchesInput, Prisma.GymUncheckedUpdateWithoutBranchesInput>;
    create: Prisma.XOR<Prisma.GymCreateWithoutBranchesInput, Prisma.GymUncheckedCreateWithoutBranchesInput>;
    where?: Prisma.GymWhereInput;
};
export type GymUpdateToOneWithWhereWithoutBranchesInput = {
    where?: Prisma.GymWhereInput;
    data: Prisma.XOR<Prisma.GymUpdateWithoutBranchesInput, Prisma.GymUncheckedUpdateWithoutBranchesInput>;
};
export type GymUpdateWithoutBranchesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumGymStatusFieldUpdateOperationsInput | $Enums.GymStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memberships?: Prisma.GymMembershipUpdateManyWithoutGymNestedInput;
    members?: Prisma.MemberUpdateManyWithoutGymNestedInput;
    membershipPlans?: Prisma.MembershipPlanUpdateManyWithoutGymNestedInput;
};
export type GymUncheckedUpdateWithoutBranchesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumGymStatusFieldUpdateOperationsInput | $Enums.GymStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memberships?: Prisma.GymMembershipUncheckedUpdateManyWithoutGymNestedInput;
    members?: Prisma.MemberUncheckedUpdateManyWithoutGymNestedInput;
    membershipPlans?: Prisma.MembershipPlanUncheckedUpdateManyWithoutGymNestedInput;
};
export type GymCreateWithoutMembersInput = {
    id?: string;
    name: string;
    slug: string;
    email?: string | null;
    phone?: string | null;
    status?: $Enums.GymStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    memberships?: Prisma.GymMembershipCreateNestedManyWithoutGymInput;
    branches?: Prisma.BranchCreateNestedManyWithoutGymInput;
    membershipPlans?: Prisma.MembershipPlanCreateNestedManyWithoutGymInput;
};
export type GymUncheckedCreateWithoutMembersInput = {
    id?: string;
    name: string;
    slug: string;
    email?: string | null;
    phone?: string | null;
    status?: $Enums.GymStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    memberships?: Prisma.GymMembershipUncheckedCreateNestedManyWithoutGymInput;
    branches?: Prisma.BranchUncheckedCreateNestedManyWithoutGymInput;
    membershipPlans?: Prisma.MembershipPlanUncheckedCreateNestedManyWithoutGymInput;
};
export type GymCreateOrConnectWithoutMembersInput = {
    where: Prisma.GymWhereUniqueInput;
    create: Prisma.XOR<Prisma.GymCreateWithoutMembersInput, Prisma.GymUncheckedCreateWithoutMembersInput>;
};
export type GymUpsertWithoutMembersInput = {
    update: Prisma.XOR<Prisma.GymUpdateWithoutMembersInput, Prisma.GymUncheckedUpdateWithoutMembersInput>;
    create: Prisma.XOR<Prisma.GymCreateWithoutMembersInput, Prisma.GymUncheckedCreateWithoutMembersInput>;
    where?: Prisma.GymWhereInput;
};
export type GymUpdateToOneWithWhereWithoutMembersInput = {
    where?: Prisma.GymWhereInput;
    data: Prisma.XOR<Prisma.GymUpdateWithoutMembersInput, Prisma.GymUncheckedUpdateWithoutMembersInput>;
};
export type GymUpdateWithoutMembersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumGymStatusFieldUpdateOperationsInput | $Enums.GymStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memberships?: Prisma.GymMembershipUpdateManyWithoutGymNestedInput;
    branches?: Prisma.BranchUpdateManyWithoutGymNestedInput;
    membershipPlans?: Prisma.MembershipPlanUpdateManyWithoutGymNestedInput;
};
export type GymUncheckedUpdateWithoutMembersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumGymStatusFieldUpdateOperationsInput | $Enums.GymStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memberships?: Prisma.GymMembershipUncheckedUpdateManyWithoutGymNestedInput;
    branches?: Prisma.BranchUncheckedUpdateManyWithoutGymNestedInput;
    membershipPlans?: Prisma.MembershipPlanUncheckedUpdateManyWithoutGymNestedInput;
};
export type GymCreateWithoutMembershipPlansInput = {
    id?: string;
    name: string;
    slug: string;
    email?: string | null;
    phone?: string | null;
    status?: $Enums.GymStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    memberships?: Prisma.GymMembershipCreateNestedManyWithoutGymInput;
    branches?: Prisma.BranchCreateNestedManyWithoutGymInput;
    members?: Prisma.MemberCreateNestedManyWithoutGymInput;
};
export type GymUncheckedCreateWithoutMembershipPlansInput = {
    id?: string;
    name: string;
    slug: string;
    email?: string | null;
    phone?: string | null;
    status?: $Enums.GymStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    memberships?: Prisma.GymMembershipUncheckedCreateNestedManyWithoutGymInput;
    branches?: Prisma.BranchUncheckedCreateNestedManyWithoutGymInput;
    members?: Prisma.MemberUncheckedCreateNestedManyWithoutGymInput;
};
export type GymCreateOrConnectWithoutMembershipPlansInput = {
    where: Prisma.GymWhereUniqueInput;
    create: Prisma.XOR<Prisma.GymCreateWithoutMembershipPlansInput, Prisma.GymUncheckedCreateWithoutMembershipPlansInput>;
};
export type GymUpsertWithoutMembershipPlansInput = {
    update: Prisma.XOR<Prisma.GymUpdateWithoutMembershipPlansInput, Prisma.GymUncheckedUpdateWithoutMembershipPlansInput>;
    create: Prisma.XOR<Prisma.GymCreateWithoutMembershipPlansInput, Prisma.GymUncheckedCreateWithoutMembershipPlansInput>;
    where?: Prisma.GymWhereInput;
};
export type GymUpdateToOneWithWhereWithoutMembershipPlansInput = {
    where?: Prisma.GymWhereInput;
    data: Prisma.XOR<Prisma.GymUpdateWithoutMembershipPlansInput, Prisma.GymUncheckedUpdateWithoutMembershipPlansInput>;
};
export type GymUpdateWithoutMembershipPlansInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumGymStatusFieldUpdateOperationsInput | $Enums.GymStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memberships?: Prisma.GymMembershipUpdateManyWithoutGymNestedInput;
    branches?: Prisma.BranchUpdateManyWithoutGymNestedInput;
    members?: Prisma.MemberUpdateManyWithoutGymNestedInput;
};
export type GymUncheckedUpdateWithoutMembershipPlansInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumGymStatusFieldUpdateOperationsInput | $Enums.GymStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memberships?: Prisma.GymMembershipUncheckedUpdateManyWithoutGymNestedInput;
    branches?: Prisma.BranchUncheckedUpdateManyWithoutGymNestedInput;
    members?: Prisma.MemberUncheckedUpdateManyWithoutGymNestedInput;
};
export type GymCountOutputType = {
    memberships: number;
    branches: number;
    members: number;
    membershipPlans: number;
};
export type GymCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    memberships?: boolean | GymCountOutputTypeCountMembershipsArgs;
    branches?: boolean | GymCountOutputTypeCountBranchesArgs;
    members?: boolean | GymCountOutputTypeCountMembersArgs;
    membershipPlans?: boolean | GymCountOutputTypeCountMembershipPlansArgs;
};
export type GymCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GymCountOutputTypeSelect<ExtArgs> | null;
};
export type GymCountOutputTypeCountMembershipsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GymMembershipWhereInput;
};
export type GymCountOutputTypeCountBranchesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BranchWhereInput;
};
export type GymCountOutputTypeCountMembersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MemberWhereInput;
};
export type GymCountOutputTypeCountMembershipPlansArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MembershipPlanWhereInput;
};
export type GymSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    slug?: boolean;
    email?: boolean;
    phone?: boolean;
    status?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    memberships?: boolean | Prisma.Gym$membershipsArgs<ExtArgs>;
    branches?: boolean | Prisma.Gym$branchesArgs<ExtArgs>;
    members?: boolean | Prisma.Gym$membersArgs<ExtArgs>;
    membershipPlans?: boolean | Prisma.Gym$membershipPlansArgs<ExtArgs>;
    _count?: boolean | Prisma.GymCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["gym"]>;
export type GymSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    slug?: boolean;
    email?: boolean;
    phone?: boolean;
    status?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["gym"]>;
export type GymSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    slug?: boolean;
    email?: boolean;
    phone?: boolean;
    status?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["gym"]>;
export type GymSelectScalar = {
    id?: boolean;
    name?: boolean;
    slug?: boolean;
    email?: boolean;
    phone?: boolean;
    status?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type GymOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "slug" | "email" | "phone" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["gym"]>;
export type GymInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    memberships?: boolean | Prisma.Gym$membershipsArgs<ExtArgs>;
    branches?: boolean | Prisma.Gym$branchesArgs<ExtArgs>;
    members?: boolean | Prisma.Gym$membersArgs<ExtArgs>;
    membershipPlans?: boolean | Prisma.Gym$membershipPlansArgs<ExtArgs>;
    _count?: boolean | Prisma.GymCountOutputTypeDefaultArgs<ExtArgs>;
};
export type GymIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type GymIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $GymPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Gym";
    objects: {
        memberships: Prisma.$GymMembershipPayload<ExtArgs>[];
        branches: Prisma.$BranchPayload<ExtArgs>[];
        members: Prisma.$MemberPayload<ExtArgs>[];
        membershipPlans: Prisma.$MembershipPlanPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        name: string;
        slug: string;
        email: string | null;
        phone: string | null;
        status: $Enums.GymStatus;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["gym"]>;
    composites: {};
};
export type GymGetPayload<S extends boolean | null | undefined | GymDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$GymPayload, S>;
export type GymCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<GymFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: GymCountAggregateInputType | true;
};
export interface GymDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Gym'];
        meta: {
            name: 'Gym';
        };
    };
    findUnique<T extends GymFindUniqueArgs>(args: Prisma.SelectSubset<T, GymFindUniqueArgs<ExtArgs>>): Prisma.Prisma__GymClient<runtime.Types.Result.GetResult<Prisma.$GymPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends GymFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, GymFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__GymClient<runtime.Types.Result.GetResult<Prisma.$GymPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends GymFindFirstArgs>(args?: Prisma.SelectSubset<T, GymFindFirstArgs<ExtArgs>>): Prisma.Prisma__GymClient<runtime.Types.Result.GetResult<Prisma.$GymPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends GymFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, GymFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__GymClient<runtime.Types.Result.GetResult<Prisma.$GymPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends GymFindManyArgs>(args?: Prisma.SelectSubset<T, GymFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GymPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends GymCreateArgs>(args: Prisma.SelectSubset<T, GymCreateArgs<ExtArgs>>): Prisma.Prisma__GymClient<runtime.Types.Result.GetResult<Prisma.$GymPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends GymCreateManyArgs>(args?: Prisma.SelectSubset<T, GymCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends GymCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, GymCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GymPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends GymDeleteArgs>(args: Prisma.SelectSubset<T, GymDeleteArgs<ExtArgs>>): Prisma.Prisma__GymClient<runtime.Types.Result.GetResult<Prisma.$GymPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends GymUpdateArgs>(args: Prisma.SelectSubset<T, GymUpdateArgs<ExtArgs>>): Prisma.Prisma__GymClient<runtime.Types.Result.GetResult<Prisma.$GymPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends GymDeleteManyArgs>(args?: Prisma.SelectSubset<T, GymDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends GymUpdateManyArgs>(args: Prisma.SelectSubset<T, GymUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends GymUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, GymUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GymPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends GymUpsertArgs>(args: Prisma.SelectSubset<T, GymUpsertArgs<ExtArgs>>): Prisma.Prisma__GymClient<runtime.Types.Result.GetResult<Prisma.$GymPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends GymCountArgs>(args?: Prisma.Subset<T, GymCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], GymCountAggregateOutputType> : number>;
    aggregate<T extends GymAggregateArgs>(args: Prisma.Subset<T, GymAggregateArgs>): Prisma.PrismaPromise<GetGymAggregateType<T>>;
    groupBy<T extends GymGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: GymGroupByArgs['orderBy'];
    } : {
        orderBy?: GymGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, GymGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGymGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: GymFieldRefs;
}
export interface Prisma__GymClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    memberships<T extends Prisma.Gym$membershipsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Gym$membershipsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GymMembershipPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    branches<T extends Prisma.Gym$branchesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Gym$branchesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BranchPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    members<T extends Prisma.Gym$membersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Gym$membersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MemberPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    membershipPlans<T extends Prisma.Gym$membershipPlansArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Gym$membershipPlansArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MembershipPlanPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface GymFieldRefs {
    readonly id: Prisma.FieldRef<"Gym", 'String'>;
    readonly name: Prisma.FieldRef<"Gym", 'String'>;
    readonly slug: Prisma.FieldRef<"Gym", 'String'>;
    readonly email: Prisma.FieldRef<"Gym", 'String'>;
    readonly phone: Prisma.FieldRef<"Gym", 'String'>;
    readonly status: Prisma.FieldRef<"Gym", 'GymStatus'>;
    readonly createdAt: Prisma.FieldRef<"Gym", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Gym", 'DateTime'>;
}
export type GymFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GymSelect<ExtArgs> | null;
    omit?: Prisma.GymOmit<ExtArgs> | null;
    include?: Prisma.GymInclude<ExtArgs> | null;
    where: Prisma.GymWhereUniqueInput;
};
export type GymFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GymSelect<ExtArgs> | null;
    omit?: Prisma.GymOmit<ExtArgs> | null;
    include?: Prisma.GymInclude<ExtArgs> | null;
    where: Prisma.GymWhereUniqueInput;
};
export type GymFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GymSelect<ExtArgs> | null;
    omit?: Prisma.GymOmit<ExtArgs> | null;
    include?: Prisma.GymInclude<ExtArgs> | null;
    where?: Prisma.GymWhereInput;
    orderBy?: Prisma.GymOrderByWithRelationInput | Prisma.GymOrderByWithRelationInput[];
    cursor?: Prisma.GymWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.GymScalarFieldEnum | Prisma.GymScalarFieldEnum[];
};
export type GymFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GymSelect<ExtArgs> | null;
    omit?: Prisma.GymOmit<ExtArgs> | null;
    include?: Prisma.GymInclude<ExtArgs> | null;
    where?: Prisma.GymWhereInput;
    orderBy?: Prisma.GymOrderByWithRelationInput | Prisma.GymOrderByWithRelationInput[];
    cursor?: Prisma.GymWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.GymScalarFieldEnum | Prisma.GymScalarFieldEnum[];
};
export type GymFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GymSelect<ExtArgs> | null;
    omit?: Prisma.GymOmit<ExtArgs> | null;
    include?: Prisma.GymInclude<ExtArgs> | null;
    where?: Prisma.GymWhereInput;
    orderBy?: Prisma.GymOrderByWithRelationInput | Prisma.GymOrderByWithRelationInput[];
    cursor?: Prisma.GymWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.GymScalarFieldEnum | Prisma.GymScalarFieldEnum[];
};
export type GymCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GymSelect<ExtArgs> | null;
    omit?: Prisma.GymOmit<ExtArgs> | null;
    include?: Prisma.GymInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.GymCreateInput, Prisma.GymUncheckedCreateInput>;
};
export type GymCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.GymCreateManyInput | Prisma.GymCreateManyInput[];
    skipDuplicates?: boolean;
};
export type GymCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GymSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.GymOmit<ExtArgs> | null;
    data: Prisma.GymCreateManyInput | Prisma.GymCreateManyInput[];
    skipDuplicates?: boolean;
};
export type GymUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GymSelect<ExtArgs> | null;
    omit?: Prisma.GymOmit<ExtArgs> | null;
    include?: Prisma.GymInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.GymUpdateInput, Prisma.GymUncheckedUpdateInput>;
    where: Prisma.GymWhereUniqueInput;
};
export type GymUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.GymUpdateManyMutationInput, Prisma.GymUncheckedUpdateManyInput>;
    where?: Prisma.GymWhereInput;
    limit?: number;
};
export type GymUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GymSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.GymOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.GymUpdateManyMutationInput, Prisma.GymUncheckedUpdateManyInput>;
    where?: Prisma.GymWhereInput;
    limit?: number;
};
export type GymUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GymSelect<ExtArgs> | null;
    omit?: Prisma.GymOmit<ExtArgs> | null;
    include?: Prisma.GymInclude<ExtArgs> | null;
    where: Prisma.GymWhereUniqueInput;
    create: Prisma.XOR<Prisma.GymCreateInput, Prisma.GymUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.GymUpdateInput, Prisma.GymUncheckedUpdateInput>;
};
export type GymDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GymSelect<ExtArgs> | null;
    omit?: Prisma.GymOmit<ExtArgs> | null;
    include?: Prisma.GymInclude<ExtArgs> | null;
    where: Prisma.GymWhereUniqueInput;
};
export type GymDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GymWhereInput;
    limit?: number;
};
export type Gym$membershipsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GymMembershipSelect<ExtArgs> | null;
    omit?: Prisma.GymMembershipOmit<ExtArgs> | null;
    include?: Prisma.GymMembershipInclude<ExtArgs> | null;
    where?: Prisma.GymMembershipWhereInput;
    orderBy?: Prisma.GymMembershipOrderByWithRelationInput | Prisma.GymMembershipOrderByWithRelationInput[];
    cursor?: Prisma.GymMembershipWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.GymMembershipScalarFieldEnum | Prisma.GymMembershipScalarFieldEnum[];
};
export type Gym$branchesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BranchSelect<ExtArgs> | null;
    omit?: Prisma.BranchOmit<ExtArgs> | null;
    include?: Prisma.BranchInclude<ExtArgs> | null;
    where?: Prisma.BranchWhereInput;
    orderBy?: Prisma.BranchOrderByWithRelationInput | Prisma.BranchOrderByWithRelationInput[];
    cursor?: Prisma.BranchWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BranchScalarFieldEnum | Prisma.BranchScalarFieldEnum[];
};
export type Gym$membersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MemberSelect<ExtArgs> | null;
    omit?: Prisma.MemberOmit<ExtArgs> | null;
    include?: Prisma.MemberInclude<ExtArgs> | null;
    where?: Prisma.MemberWhereInput;
    orderBy?: Prisma.MemberOrderByWithRelationInput | Prisma.MemberOrderByWithRelationInput[];
    cursor?: Prisma.MemberWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MemberScalarFieldEnum | Prisma.MemberScalarFieldEnum[];
};
export type Gym$membershipPlansArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MembershipPlanSelect<ExtArgs> | null;
    omit?: Prisma.MembershipPlanOmit<ExtArgs> | null;
    include?: Prisma.MembershipPlanInclude<ExtArgs> | null;
    where?: Prisma.MembershipPlanWhereInput;
    orderBy?: Prisma.MembershipPlanOrderByWithRelationInput | Prisma.MembershipPlanOrderByWithRelationInput[];
    cursor?: Prisma.MembershipPlanWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MembershipPlanScalarFieldEnum | Prisma.MembershipPlanScalarFieldEnum[];
};
export type GymDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GymSelect<ExtArgs> | null;
    omit?: Prisma.GymOmit<ExtArgs> | null;
    include?: Prisma.GymInclude<ExtArgs> | null;
};
