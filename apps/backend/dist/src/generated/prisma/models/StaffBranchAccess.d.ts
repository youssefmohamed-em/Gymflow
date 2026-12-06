import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type StaffBranchAccessModel = runtime.Types.Result.DefaultSelection<Prisma.$StaffBranchAccessPayload>;
export type AggregateStaffBranchAccess = {
    _count: StaffBranchAccessCountAggregateOutputType | null;
    _min: StaffBranchAccessMinAggregateOutputType | null;
    _max: StaffBranchAccessMaxAggregateOutputType | null;
};
export type StaffBranchAccessMinAggregateOutputType = {
    id: string | null;
    gymId: string | null;
    membershipId: string | null;
    branchId: string | null;
    createdAt: Date | null;
};
export type StaffBranchAccessMaxAggregateOutputType = {
    id: string | null;
    gymId: string | null;
    membershipId: string | null;
    branchId: string | null;
    createdAt: Date | null;
};
export type StaffBranchAccessCountAggregateOutputType = {
    id: number;
    gymId: number;
    membershipId: number;
    branchId: number;
    createdAt: number;
    _all: number;
};
export type StaffBranchAccessMinAggregateInputType = {
    id?: true;
    gymId?: true;
    membershipId?: true;
    branchId?: true;
    createdAt?: true;
};
export type StaffBranchAccessMaxAggregateInputType = {
    id?: true;
    gymId?: true;
    membershipId?: true;
    branchId?: true;
    createdAt?: true;
};
export type StaffBranchAccessCountAggregateInputType = {
    id?: true;
    gymId?: true;
    membershipId?: true;
    branchId?: true;
    createdAt?: true;
    _all?: true;
};
export type StaffBranchAccessAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StaffBranchAccessWhereInput;
    orderBy?: Prisma.StaffBranchAccessOrderByWithRelationInput | Prisma.StaffBranchAccessOrderByWithRelationInput[];
    cursor?: Prisma.StaffBranchAccessWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | StaffBranchAccessCountAggregateInputType;
    _min?: StaffBranchAccessMinAggregateInputType;
    _max?: StaffBranchAccessMaxAggregateInputType;
};
export type GetStaffBranchAccessAggregateType<T extends StaffBranchAccessAggregateArgs> = {
    [P in keyof T & keyof AggregateStaffBranchAccess]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateStaffBranchAccess[P]> : Prisma.GetScalarType<T[P], AggregateStaffBranchAccess[P]>;
};
export type StaffBranchAccessGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StaffBranchAccessWhereInput;
    orderBy?: Prisma.StaffBranchAccessOrderByWithAggregationInput | Prisma.StaffBranchAccessOrderByWithAggregationInput[];
    by: Prisma.StaffBranchAccessScalarFieldEnum[] | Prisma.StaffBranchAccessScalarFieldEnum;
    having?: Prisma.StaffBranchAccessScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: StaffBranchAccessCountAggregateInputType | true;
    _min?: StaffBranchAccessMinAggregateInputType;
    _max?: StaffBranchAccessMaxAggregateInputType;
};
export type StaffBranchAccessGroupByOutputType = {
    id: string;
    gymId: string;
    membershipId: string;
    branchId: string;
    createdAt: Date;
    _count: StaffBranchAccessCountAggregateOutputType | null;
    _min: StaffBranchAccessMinAggregateOutputType | null;
    _max: StaffBranchAccessMaxAggregateOutputType | null;
};
export type GetStaffBranchAccessGroupByPayload<T extends StaffBranchAccessGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<StaffBranchAccessGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof StaffBranchAccessGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], StaffBranchAccessGroupByOutputType[P]> : Prisma.GetScalarType<T[P], StaffBranchAccessGroupByOutputType[P]>;
}>>;
export type StaffBranchAccessWhereInput = {
    AND?: Prisma.StaffBranchAccessWhereInput | Prisma.StaffBranchAccessWhereInput[];
    OR?: Prisma.StaffBranchAccessWhereInput[];
    NOT?: Prisma.StaffBranchAccessWhereInput | Prisma.StaffBranchAccessWhereInput[];
    id?: Prisma.StringFilter<"StaffBranchAccess"> | string;
    gymId?: Prisma.StringFilter<"StaffBranchAccess"> | string;
    membershipId?: Prisma.StringFilter<"StaffBranchAccess"> | string;
    branchId?: Prisma.StringFilter<"StaffBranchAccess"> | string;
    createdAt?: Prisma.DateTimeFilter<"StaffBranchAccess"> | Date | string;
    membership?: Prisma.XOR<Prisma.GymMembershipScalarRelationFilter, Prisma.GymMembershipWhereInput>;
    branch?: Prisma.XOR<Prisma.BranchScalarRelationFilter, Prisma.BranchWhereInput>;
};
export type StaffBranchAccessOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    gymId?: Prisma.SortOrder;
    membershipId?: Prisma.SortOrder;
    branchId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    membership?: Prisma.GymMembershipOrderByWithRelationInput;
    branch?: Prisma.BranchOrderByWithRelationInput;
};
export type StaffBranchAccessWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    membershipId_branchId?: Prisma.StaffBranchAccessMembershipIdBranchIdCompoundUniqueInput;
    AND?: Prisma.StaffBranchAccessWhereInput | Prisma.StaffBranchAccessWhereInput[];
    OR?: Prisma.StaffBranchAccessWhereInput[];
    NOT?: Prisma.StaffBranchAccessWhereInput | Prisma.StaffBranchAccessWhereInput[];
    gymId?: Prisma.StringFilter<"StaffBranchAccess"> | string;
    membershipId?: Prisma.StringFilter<"StaffBranchAccess"> | string;
    branchId?: Prisma.StringFilter<"StaffBranchAccess"> | string;
    createdAt?: Prisma.DateTimeFilter<"StaffBranchAccess"> | Date | string;
    membership?: Prisma.XOR<Prisma.GymMembershipScalarRelationFilter, Prisma.GymMembershipWhereInput>;
    branch?: Prisma.XOR<Prisma.BranchScalarRelationFilter, Prisma.BranchWhereInput>;
}, "id" | "membershipId_branchId">;
export type StaffBranchAccessOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    gymId?: Prisma.SortOrder;
    membershipId?: Prisma.SortOrder;
    branchId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.StaffBranchAccessCountOrderByAggregateInput;
    _max?: Prisma.StaffBranchAccessMaxOrderByAggregateInput;
    _min?: Prisma.StaffBranchAccessMinOrderByAggregateInput;
};
export type StaffBranchAccessScalarWhereWithAggregatesInput = {
    AND?: Prisma.StaffBranchAccessScalarWhereWithAggregatesInput | Prisma.StaffBranchAccessScalarWhereWithAggregatesInput[];
    OR?: Prisma.StaffBranchAccessScalarWhereWithAggregatesInput[];
    NOT?: Prisma.StaffBranchAccessScalarWhereWithAggregatesInput | Prisma.StaffBranchAccessScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"StaffBranchAccess"> | string;
    gymId?: Prisma.StringWithAggregatesFilter<"StaffBranchAccess"> | string;
    membershipId?: Prisma.StringWithAggregatesFilter<"StaffBranchAccess"> | string;
    branchId?: Prisma.StringWithAggregatesFilter<"StaffBranchAccess"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"StaffBranchAccess"> | Date | string;
};
export type StaffBranchAccessCreateInput = {
    id?: string;
    createdAt?: Date | string;
    membership: Prisma.GymMembershipCreateNestedOneWithoutStaffBranchAccessInput;
    branch: Prisma.BranchCreateNestedOneWithoutStaffAccessInput;
};
export type StaffBranchAccessUncheckedCreateInput = {
    id?: string;
    gymId: string;
    membershipId: string;
    branchId: string;
    createdAt?: Date | string;
};
export type StaffBranchAccessUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    membership?: Prisma.GymMembershipUpdateOneRequiredWithoutStaffBranchAccessNestedInput;
    branch?: Prisma.BranchUpdateOneRequiredWithoutStaffAccessNestedInput;
};
export type StaffBranchAccessUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    gymId?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipId?: Prisma.StringFieldUpdateOperationsInput | string;
    branchId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StaffBranchAccessCreateManyInput = {
    id?: string;
    gymId: string;
    membershipId: string;
    branchId: string;
    createdAt?: Date | string;
};
export type StaffBranchAccessUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StaffBranchAccessUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    gymId?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipId?: Prisma.StringFieldUpdateOperationsInput | string;
    branchId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StaffBranchAccessListRelationFilter = {
    every?: Prisma.StaffBranchAccessWhereInput;
    some?: Prisma.StaffBranchAccessWhereInput;
    none?: Prisma.StaffBranchAccessWhereInput;
};
export type StaffBranchAccessOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type StaffBranchAccessMembershipIdBranchIdCompoundUniqueInput = {
    membershipId: string;
    branchId: string;
};
export type StaffBranchAccessCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    gymId?: Prisma.SortOrder;
    membershipId?: Prisma.SortOrder;
    branchId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type StaffBranchAccessMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    gymId?: Prisma.SortOrder;
    membershipId?: Prisma.SortOrder;
    branchId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type StaffBranchAccessMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    gymId?: Prisma.SortOrder;
    membershipId?: Prisma.SortOrder;
    branchId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type StaffBranchAccessCreateNestedManyWithoutMembershipInput = {
    create?: Prisma.XOR<Prisma.StaffBranchAccessCreateWithoutMembershipInput, Prisma.StaffBranchAccessUncheckedCreateWithoutMembershipInput> | Prisma.StaffBranchAccessCreateWithoutMembershipInput[] | Prisma.StaffBranchAccessUncheckedCreateWithoutMembershipInput[];
    connectOrCreate?: Prisma.StaffBranchAccessCreateOrConnectWithoutMembershipInput | Prisma.StaffBranchAccessCreateOrConnectWithoutMembershipInput[];
    createMany?: Prisma.StaffBranchAccessCreateManyMembershipInputEnvelope;
    connect?: Prisma.StaffBranchAccessWhereUniqueInput | Prisma.StaffBranchAccessWhereUniqueInput[];
};
export type StaffBranchAccessUncheckedCreateNestedManyWithoutMembershipInput = {
    create?: Prisma.XOR<Prisma.StaffBranchAccessCreateWithoutMembershipInput, Prisma.StaffBranchAccessUncheckedCreateWithoutMembershipInput> | Prisma.StaffBranchAccessCreateWithoutMembershipInput[] | Prisma.StaffBranchAccessUncheckedCreateWithoutMembershipInput[];
    connectOrCreate?: Prisma.StaffBranchAccessCreateOrConnectWithoutMembershipInput | Prisma.StaffBranchAccessCreateOrConnectWithoutMembershipInput[];
    createMany?: Prisma.StaffBranchAccessCreateManyMembershipInputEnvelope;
    connect?: Prisma.StaffBranchAccessWhereUniqueInput | Prisma.StaffBranchAccessWhereUniqueInput[];
};
export type StaffBranchAccessUpdateManyWithoutMembershipNestedInput = {
    create?: Prisma.XOR<Prisma.StaffBranchAccessCreateWithoutMembershipInput, Prisma.StaffBranchAccessUncheckedCreateWithoutMembershipInput> | Prisma.StaffBranchAccessCreateWithoutMembershipInput[] | Prisma.StaffBranchAccessUncheckedCreateWithoutMembershipInput[];
    connectOrCreate?: Prisma.StaffBranchAccessCreateOrConnectWithoutMembershipInput | Prisma.StaffBranchAccessCreateOrConnectWithoutMembershipInput[];
    upsert?: Prisma.StaffBranchAccessUpsertWithWhereUniqueWithoutMembershipInput | Prisma.StaffBranchAccessUpsertWithWhereUniqueWithoutMembershipInput[];
    createMany?: Prisma.StaffBranchAccessCreateManyMembershipInputEnvelope;
    set?: Prisma.StaffBranchAccessWhereUniqueInput | Prisma.StaffBranchAccessWhereUniqueInput[];
    disconnect?: Prisma.StaffBranchAccessWhereUniqueInput | Prisma.StaffBranchAccessWhereUniqueInput[];
    delete?: Prisma.StaffBranchAccessWhereUniqueInput | Prisma.StaffBranchAccessWhereUniqueInput[];
    connect?: Prisma.StaffBranchAccessWhereUniqueInput | Prisma.StaffBranchAccessWhereUniqueInput[];
    update?: Prisma.StaffBranchAccessUpdateWithWhereUniqueWithoutMembershipInput | Prisma.StaffBranchAccessUpdateWithWhereUniqueWithoutMembershipInput[];
    updateMany?: Prisma.StaffBranchAccessUpdateManyWithWhereWithoutMembershipInput | Prisma.StaffBranchAccessUpdateManyWithWhereWithoutMembershipInput[];
    deleteMany?: Prisma.StaffBranchAccessScalarWhereInput | Prisma.StaffBranchAccessScalarWhereInput[];
};
export type StaffBranchAccessUncheckedUpdateManyWithoutMembershipNestedInput = {
    create?: Prisma.XOR<Prisma.StaffBranchAccessCreateWithoutMembershipInput, Prisma.StaffBranchAccessUncheckedCreateWithoutMembershipInput> | Prisma.StaffBranchAccessCreateWithoutMembershipInput[] | Prisma.StaffBranchAccessUncheckedCreateWithoutMembershipInput[];
    connectOrCreate?: Prisma.StaffBranchAccessCreateOrConnectWithoutMembershipInput | Prisma.StaffBranchAccessCreateOrConnectWithoutMembershipInput[];
    upsert?: Prisma.StaffBranchAccessUpsertWithWhereUniqueWithoutMembershipInput | Prisma.StaffBranchAccessUpsertWithWhereUniqueWithoutMembershipInput[];
    createMany?: Prisma.StaffBranchAccessCreateManyMembershipInputEnvelope;
    set?: Prisma.StaffBranchAccessWhereUniqueInput | Prisma.StaffBranchAccessWhereUniqueInput[];
    disconnect?: Prisma.StaffBranchAccessWhereUniqueInput | Prisma.StaffBranchAccessWhereUniqueInput[];
    delete?: Prisma.StaffBranchAccessWhereUniqueInput | Prisma.StaffBranchAccessWhereUniqueInput[];
    connect?: Prisma.StaffBranchAccessWhereUniqueInput | Prisma.StaffBranchAccessWhereUniqueInput[];
    update?: Prisma.StaffBranchAccessUpdateWithWhereUniqueWithoutMembershipInput | Prisma.StaffBranchAccessUpdateWithWhereUniqueWithoutMembershipInput[];
    updateMany?: Prisma.StaffBranchAccessUpdateManyWithWhereWithoutMembershipInput | Prisma.StaffBranchAccessUpdateManyWithWhereWithoutMembershipInput[];
    deleteMany?: Prisma.StaffBranchAccessScalarWhereInput | Prisma.StaffBranchAccessScalarWhereInput[];
};
export type StaffBranchAccessCreateNestedManyWithoutBranchInput = {
    create?: Prisma.XOR<Prisma.StaffBranchAccessCreateWithoutBranchInput, Prisma.StaffBranchAccessUncheckedCreateWithoutBranchInput> | Prisma.StaffBranchAccessCreateWithoutBranchInput[] | Prisma.StaffBranchAccessUncheckedCreateWithoutBranchInput[];
    connectOrCreate?: Prisma.StaffBranchAccessCreateOrConnectWithoutBranchInput | Prisma.StaffBranchAccessCreateOrConnectWithoutBranchInput[];
    createMany?: Prisma.StaffBranchAccessCreateManyBranchInputEnvelope;
    connect?: Prisma.StaffBranchAccessWhereUniqueInput | Prisma.StaffBranchAccessWhereUniqueInput[];
};
export type StaffBranchAccessUncheckedCreateNestedManyWithoutBranchInput = {
    create?: Prisma.XOR<Prisma.StaffBranchAccessCreateWithoutBranchInput, Prisma.StaffBranchAccessUncheckedCreateWithoutBranchInput> | Prisma.StaffBranchAccessCreateWithoutBranchInput[] | Prisma.StaffBranchAccessUncheckedCreateWithoutBranchInput[];
    connectOrCreate?: Prisma.StaffBranchAccessCreateOrConnectWithoutBranchInput | Prisma.StaffBranchAccessCreateOrConnectWithoutBranchInput[];
    createMany?: Prisma.StaffBranchAccessCreateManyBranchInputEnvelope;
    connect?: Prisma.StaffBranchAccessWhereUniqueInput | Prisma.StaffBranchAccessWhereUniqueInput[];
};
export type StaffBranchAccessUpdateManyWithoutBranchNestedInput = {
    create?: Prisma.XOR<Prisma.StaffBranchAccessCreateWithoutBranchInput, Prisma.StaffBranchAccessUncheckedCreateWithoutBranchInput> | Prisma.StaffBranchAccessCreateWithoutBranchInput[] | Prisma.StaffBranchAccessUncheckedCreateWithoutBranchInput[];
    connectOrCreate?: Prisma.StaffBranchAccessCreateOrConnectWithoutBranchInput | Prisma.StaffBranchAccessCreateOrConnectWithoutBranchInput[];
    upsert?: Prisma.StaffBranchAccessUpsertWithWhereUniqueWithoutBranchInput | Prisma.StaffBranchAccessUpsertWithWhereUniqueWithoutBranchInput[];
    createMany?: Prisma.StaffBranchAccessCreateManyBranchInputEnvelope;
    set?: Prisma.StaffBranchAccessWhereUniqueInput | Prisma.StaffBranchAccessWhereUniqueInput[];
    disconnect?: Prisma.StaffBranchAccessWhereUniqueInput | Prisma.StaffBranchAccessWhereUniqueInput[];
    delete?: Prisma.StaffBranchAccessWhereUniqueInput | Prisma.StaffBranchAccessWhereUniqueInput[];
    connect?: Prisma.StaffBranchAccessWhereUniqueInput | Prisma.StaffBranchAccessWhereUniqueInput[];
    update?: Prisma.StaffBranchAccessUpdateWithWhereUniqueWithoutBranchInput | Prisma.StaffBranchAccessUpdateWithWhereUniqueWithoutBranchInput[];
    updateMany?: Prisma.StaffBranchAccessUpdateManyWithWhereWithoutBranchInput | Prisma.StaffBranchAccessUpdateManyWithWhereWithoutBranchInput[];
    deleteMany?: Prisma.StaffBranchAccessScalarWhereInput | Prisma.StaffBranchAccessScalarWhereInput[];
};
export type StaffBranchAccessUncheckedUpdateManyWithoutBranchNestedInput = {
    create?: Prisma.XOR<Prisma.StaffBranchAccessCreateWithoutBranchInput, Prisma.StaffBranchAccessUncheckedCreateWithoutBranchInput> | Prisma.StaffBranchAccessCreateWithoutBranchInput[] | Prisma.StaffBranchAccessUncheckedCreateWithoutBranchInput[];
    connectOrCreate?: Prisma.StaffBranchAccessCreateOrConnectWithoutBranchInput | Prisma.StaffBranchAccessCreateOrConnectWithoutBranchInput[];
    upsert?: Prisma.StaffBranchAccessUpsertWithWhereUniqueWithoutBranchInput | Prisma.StaffBranchAccessUpsertWithWhereUniqueWithoutBranchInput[];
    createMany?: Prisma.StaffBranchAccessCreateManyBranchInputEnvelope;
    set?: Prisma.StaffBranchAccessWhereUniqueInput | Prisma.StaffBranchAccessWhereUniqueInput[];
    disconnect?: Prisma.StaffBranchAccessWhereUniqueInput | Prisma.StaffBranchAccessWhereUniqueInput[];
    delete?: Prisma.StaffBranchAccessWhereUniqueInput | Prisma.StaffBranchAccessWhereUniqueInput[];
    connect?: Prisma.StaffBranchAccessWhereUniqueInput | Prisma.StaffBranchAccessWhereUniqueInput[];
    update?: Prisma.StaffBranchAccessUpdateWithWhereUniqueWithoutBranchInput | Prisma.StaffBranchAccessUpdateWithWhereUniqueWithoutBranchInput[];
    updateMany?: Prisma.StaffBranchAccessUpdateManyWithWhereWithoutBranchInput | Prisma.StaffBranchAccessUpdateManyWithWhereWithoutBranchInput[];
    deleteMany?: Prisma.StaffBranchAccessScalarWhereInput | Prisma.StaffBranchAccessScalarWhereInput[];
};
export type StaffBranchAccessCreateWithoutMembershipInput = {
    id?: string;
    createdAt?: Date | string;
    branch: Prisma.BranchCreateNestedOneWithoutStaffAccessInput;
};
export type StaffBranchAccessUncheckedCreateWithoutMembershipInput = {
    id?: string;
    branchId: string;
    createdAt?: Date | string;
};
export type StaffBranchAccessCreateOrConnectWithoutMembershipInput = {
    where: Prisma.StaffBranchAccessWhereUniqueInput;
    create: Prisma.XOR<Prisma.StaffBranchAccessCreateWithoutMembershipInput, Prisma.StaffBranchAccessUncheckedCreateWithoutMembershipInput>;
};
export type StaffBranchAccessCreateManyMembershipInputEnvelope = {
    data: Prisma.StaffBranchAccessCreateManyMembershipInput | Prisma.StaffBranchAccessCreateManyMembershipInput[];
    skipDuplicates?: boolean;
};
export type StaffBranchAccessUpsertWithWhereUniqueWithoutMembershipInput = {
    where: Prisma.StaffBranchAccessWhereUniqueInput;
    update: Prisma.XOR<Prisma.StaffBranchAccessUpdateWithoutMembershipInput, Prisma.StaffBranchAccessUncheckedUpdateWithoutMembershipInput>;
    create: Prisma.XOR<Prisma.StaffBranchAccessCreateWithoutMembershipInput, Prisma.StaffBranchAccessUncheckedCreateWithoutMembershipInput>;
};
export type StaffBranchAccessUpdateWithWhereUniqueWithoutMembershipInput = {
    where: Prisma.StaffBranchAccessWhereUniqueInput;
    data: Prisma.XOR<Prisma.StaffBranchAccessUpdateWithoutMembershipInput, Prisma.StaffBranchAccessUncheckedUpdateWithoutMembershipInput>;
};
export type StaffBranchAccessUpdateManyWithWhereWithoutMembershipInput = {
    where: Prisma.StaffBranchAccessScalarWhereInput;
    data: Prisma.XOR<Prisma.StaffBranchAccessUpdateManyMutationInput, Prisma.StaffBranchAccessUncheckedUpdateManyWithoutMembershipInput>;
};
export type StaffBranchAccessScalarWhereInput = {
    AND?: Prisma.StaffBranchAccessScalarWhereInput | Prisma.StaffBranchAccessScalarWhereInput[];
    OR?: Prisma.StaffBranchAccessScalarWhereInput[];
    NOT?: Prisma.StaffBranchAccessScalarWhereInput | Prisma.StaffBranchAccessScalarWhereInput[];
    id?: Prisma.StringFilter<"StaffBranchAccess"> | string;
    gymId?: Prisma.StringFilter<"StaffBranchAccess"> | string;
    membershipId?: Prisma.StringFilter<"StaffBranchAccess"> | string;
    branchId?: Prisma.StringFilter<"StaffBranchAccess"> | string;
    createdAt?: Prisma.DateTimeFilter<"StaffBranchAccess"> | Date | string;
};
export type StaffBranchAccessCreateWithoutBranchInput = {
    id?: string;
    createdAt?: Date | string;
    membership: Prisma.GymMembershipCreateNestedOneWithoutStaffBranchAccessInput;
};
export type StaffBranchAccessUncheckedCreateWithoutBranchInput = {
    id?: string;
    membershipId: string;
    createdAt?: Date | string;
};
export type StaffBranchAccessCreateOrConnectWithoutBranchInput = {
    where: Prisma.StaffBranchAccessWhereUniqueInput;
    create: Prisma.XOR<Prisma.StaffBranchAccessCreateWithoutBranchInput, Prisma.StaffBranchAccessUncheckedCreateWithoutBranchInput>;
};
export type StaffBranchAccessCreateManyBranchInputEnvelope = {
    data: Prisma.StaffBranchAccessCreateManyBranchInput | Prisma.StaffBranchAccessCreateManyBranchInput[];
    skipDuplicates?: boolean;
};
export type StaffBranchAccessUpsertWithWhereUniqueWithoutBranchInput = {
    where: Prisma.StaffBranchAccessWhereUniqueInput;
    update: Prisma.XOR<Prisma.StaffBranchAccessUpdateWithoutBranchInput, Prisma.StaffBranchAccessUncheckedUpdateWithoutBranchInput>;
    create: Prisma.XOR<Prisma.StaffBranchAccessCreateWithoutBranchInput, Prisma.StaffBranchAccessUncheckedCreateWithoutBranchInput>;
};
export type StaffBranchAccessUpdateWithWhereUniqueWithoutBranchInput = {
    where: Prisma.StaffBranchAccessWhereUniqueInput;
    data: Prisma.XOR<Prisma.StaffBranchAccessUpdateWithoutBranchInput, Prisma.StaffBranchAccessUncheckedUpdateWithoutBranchInput>;
};
export type StaffBranchAccessUpdateManyWithWhereWithoutBranchInput = {
    where: Prisma.StaffBranchAccessScalarWhereInput;
    data: Prisma.XOR<Prisma.StaffBranchAccessUpdateManyMutationInput, Prisma.StaffBranchAccessUncheckedUpdateManyWithoutBranchInput>;
};
export type StaffBranchAccessCreateManyMembershipInput = {
    id?: string;
    branchId: string;
    createdAt?: Date | string;
};
export type StaffBranchAccessUpdateWithoutMembershipInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    branch?: Prisma.BranchUpdateOneRequiredWithoutStaffAccessNestedInput;
};
export type StaffBranchAccessUncheckedUpdateWithoutMembershipInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    branchId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StaffBranchAccessUncheckedUpdateManyWithoutMembershipInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    branchId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StaffBranchAccessCreateManyBranchInput = {
    id?: string;
    membershipId: string;
    createdAt?: Date | string;
};
export type StaffBranchAccessUpdateWithoutBranchInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    membership?: Prisma.GymMembershipUpdateOneRequiredWithoutStaffBranchAccessNestedInput;
};
export type StaffBranchAccessUncheckedUpdateWithoutBranchInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StaffBranchAccessUncheckedUpdateManyWithoutBranchInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    membershipId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StaffBranchAccessSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    gymId?: boolean;
    membershipId?: boolean;
    branchId?: boolean;
    createdAt?: boolean;
    membership?: boolean | Prisma.GymMembershipDefaultArgs<ExtArgs>;
    branch?: boolean | Prisma.BranchDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["staffBranchAccess"]>;
export type StaffBranchAccessSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    gymId?: boolean;
    membershipId?: boolean;
    branchId?: boolean;
    createdAt?: boolean;
    membership?: boolean | Prisma.GymMembershipDefaultArgs<ExtArgs>;
    branch?: boolean | Prisma.BranchDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["staffBranchAccess"]>;
export type StaffBranchAccessSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    gymId?: boolean;
    membershipId?: boolean;
    branchId?: boolean;
    createdAt?: boolean;
    membership?: boolean | Prisma.GymMembershipDefaultArgs<ExtArgs>;
    branch?: boolean | Prisma.BranchDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["staffBranchAccess"]>;
export type StaffBranchAccessSelectScalar = {
    id?: boolean;
    gymId?: boolean;
    membershipId?: boolean;
    branchId?: boolean;
    createdAt?: boolean;
};
export type StaffBranchAccessOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "gymId" | "membershipId" | "branchId" | "createdAt", ExtArgs["result"]["staffBranchAccess"]>;
export type StaffBranchAccessInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    membership?: boolean | Prisma.GymMembershipDefaultArgs<ExtArgs>;
    branch?: boolean | Prisma.BranchDefaultArgs<ExtArgs>;
};
export type StaffBranchAccessIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    membership?: boolean | Prisma.GymMembershipDefaultArgs<ExtArgs>;
    branch?: boolean | Prisma.BranchDefaultArgs<ExtArgs>;
};
export type StaffBranchAccessIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    membership?: boolean | Prisma.GymMembershipDefaultArgs<ExtArgs>;
    branch?: boolean | Prisma.BranchDefaultArgs<ExtArgs>;
};
export type $StaffBranchAccessPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "StaffBranchAccess";
    objects: {
        membership: Prisma.$GymMembershipPayload<ExtArgs>;
        branch: Prisma.$BranchPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        gymId: string;
        membershipId: string;
        branchId: string;
        createdAt: Date;
    }, ExtArgs["result"]["staffBranchAccess"]>;
    composites: {};
};
export type StaffBranchAccessGetPayload<S extends boolean | null | undefined | StaffBranchAccessDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$StaffBranchAccessPayload, S>;
export type StaffBranchAccessCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<StaffBranchAccessFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: StaffBranchAccessCountAggregateInputType | true;
};
export interface StaffBranchAccessDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['StaffBranchAccess'];
        meta: {
            name: 'StaffBranchAccess';
        };
    };
    findUnique<T extends StaffBranchAccessFindUniqueArgs>(args: Prisma.SelectSubset<T, StaffBranchAccessFindUniqueArgs<ExtArgs>>): Prisma.Prisma__StaffBranchAccessClient<runtime.Types.Result.GetResult<Prisma.$StaffBranchAccessPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends StaffBranchAccessFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, StaffBranchAccessFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__StaffBranchAccessClient<runtime.Types.Result.GetResult<Prisma.$StaffBranchAccessPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends StaffBranchAccessFindFirstArgs>(args?: Prisma.SelectSubset<T, StaffBranchAccessFindFirstArgs<ExtArgs>>): Prisma.Prisma__StaffBranchAccessClient<runtime.Types.Result.GetResult<Prisma.$StaffBranchAccessPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends StaffBranchAccessFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, StaffBranchAccessFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__StaffBranchAccessClient<runtime.Types.Result.GetResult<Prisma.$StaffBranchAccessPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends StaffBranchAccessFindManyArgs>(args?: Prisma.SelectSubset<T, StaffBranchAccessFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StaffBranchAccessPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends StaffBranchAccessCreateArgs>(args: Prisma.SelectSubset<T, StaffBranchAccessCreateArgs<ExtArgs>>): Prisma.Prisma__StaffBranchAccessClient<runtime.Types.Result.GetResult<Prisma.$StaffBranchAccessPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends StaffBranchAccessCreateManyArgs>(args?: Prisma.SelectSubset<T, StaffBranchAccessCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends StaffBranchAccessCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, StaffBranchAccessCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StaffBranchAccessPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends StaffBranchAccessDeleteArgs>(args: Prisma.SelectSubset<T, StaffBranchAccessDeleteArgs<ExtArgs>>): Prisma.Prisma__StaffBranchAccessClient<runtime.Types.Result.GetResult<Prisma.$StaffBranchAccessPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends StaffBranchAccessUpdateArgs>(args: Prisma.SelectSubset<T, StaffBranchAccessUpdateArgs<ExtArgs>>): Prisma.Prisma__StaffBranchAccessClient<runtime.Types.Result.GetResult<Prisma.$StaffBranchAccessPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends StaffBranchAccessDeleteManyArgs>(args?: Prisma.SelectSubset<T, StaffBranchAccessDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends StaffBranchAccessUpdateManyArgs>(args: Prisma.SelectSubset<T, StaffBranchAccessUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends StaffBranchAccessUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, StaffBranchAccessUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StaffBranchAccessPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends StaffBranchAccessUpsertArgs>(args: Prisma.SelectSubset<T, StaffBranchAccessUpsertArgs<ExtArgs>>): Prisma.Prisma__StaffBranchAccessClient<runtime.Types.Result.GetResult<Prisma.$StaffBranchAccessPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends StaffBranchAccessCountArgs>(args?: Prisma.Subset<T, StaffBranchAccessCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], StaffBranchAccessCountAggregateOutputType> : number>;
    aggregate<T extends StaffBranchAccessAggregateArgs>(args: Prisma.Subset<T, StaffBranchAccessAggregateArgs>): Prisma.PrismaPromise<GetStaffBranchAccessAggregateType<T>>;
    groupBy<T extends StaffBranchAccessGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: StaffBranchAccessGroupByArgs['orderBy'];
    } : {
        orderBy?: StaffBranchAccessGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, StaffBranchAccessGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStaffBranchAccessGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: StaffBranchAccessFieldRefs;
}
export interface Prisma__StaffBranchAccessClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    membership<T extends Prisma.GymMembershipDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.GymMembershipDefaultArgs<ExtArgs>>): Prisma.Prisma__GymMembershipClient<runtime.Types.Result.GetResult<Prisma.$GymMembershipPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    branch<T extends Prisma.BranchDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.BranchDefaultArgs<ExtArgs>>): Prisma.Prisma__BranchClient<runtime.Types.Result.GetResult<Prisma.$BranchPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface StaffBranchAccessFieldRefs {
    readonly id: Prisma.FieldRef<"StaffBranchAccess", 'String'>;
    readonly gymId: Prisma.FieldRef<"StaffBranchAccess", 'String'>;
    readonly membershipId: Prisma.FieldRef<"StaffBranchAccess", 'String'>;
    readonly branchId: Prisma.FieldRef<"StaffBranchAccess", 'String'>;
    readonly createdAt: Prisma.FieldRef<"StaffBranchAccess", 'DateTime'>;
}
export type StaffBranchAccessFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffBranchAccessSelect<ExtArgs> | null;
    omit?: Prisma.StaffBranchAccessOmit<ExtArgs> | null;
    include?: Prisma.StaffBranchAccessInclude<ExtArgs> | null;
    where: Prisma.StaffBranchAccessWhereUniqueInput;
};
export type StaffBranchAccessFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffBranchAccessSelect<ExtArgs> | null;
    omit?: Prisma.StaffBranchAccessOmit<ExtArgs> | null;
    include?: Prisma.StaffBranchAccessInclude<ExtArgs> | null;
    where: Prisma.StaffBranchAccessWhereUniqueInput;
};
export type StaffBranchAccessFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffBranchAccessSelect<ExtArgs> | null;
    omit?: Prisma.StaffBranchAccessOmit<ExtArgs> | null;
    include?: Prisma.StaffBranchAccessInclude<ExtArgs> | null;
    where?: Prisma.StaffBranchAccessWhereInput;
    orderBy?: Prisma.StaffBranchAccessOrderByWithRelationInput | Prisma.StaffBranchAccessOrderByWithRelationInput[];
    cursor?: Prisma.StaffBranchAccessWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.StaffBranchAccessScalarFieldEnum | Prisma.StaffBranchAccessScalarFieldEnum[];
};
export type StaffBranchAccessFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffBranchAccessSelect<ExtArgs> | null;
    omit?: Prisma.StaffBranchAccessOmit<ExtArgs> | null;
    include?: Prisma.StaffBranchAccessInclude<ExtArgs> | null;
    where?: Prisma.StaffBranchAccessWhereInput;
    orderBy?: Prisma.StaffBranchAccessOrderByWithRelationInput | Prisma.StaffBranchAccessOrderByWithRelationInput[];
    cursor?: Prisma.StaffBranchAccessWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.StaffBranchAccessScalarFieldEnum | Prisma.StaffBranchAccessScalarFieldEnum[];
};
export type StaffBranchAccessFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffBranchAccessSelect<ExtArgs> | null;
    omit?: Prisma.StaffBranchAccessOmit<ExtArgs> | null;
    include?: Prisma.StaffBranchAccessInclude<ExtArgs> | null;
    where?: Prisma.StaffBranchAccessWhereInput;
    orderBy?: Prisma.StaffBranchAccessOrderByWithRelationInput | Prisma.StaffBranchAccessOrderByWithRelationInput[];
    cursor?: Prisma.StaffBranchAccessWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.StaffBranchAccessScalarFieldEnum | Prisma.StaffBranchAccessScalarFieldEnum[];
};
export type StaffBranchAccessCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffBranchAccessSelect<ExtArgs> | null;
    omit?: Prisma.StaffBranchAccessOmit<ExtArgs> | null;
    include?: Prisma.StaffBranchAccessInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.StaffBranchAccessCreateInput, Prisma.StaffBranchAccessUncheckedCreateInput>;
};
export type StaffBranchAccessCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.StaffBranchAccessCreateManyInput | Prisma.StaffBranchAccessCreateManyInput[];
    skipDuplicates?: boolean;
};
export type StaffBranchAccessCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffBranchAccessSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.StaffBranchAccessOmit<ExtArgs> | null;
    data: Prisma.StaffBranchAccessCreateManyInput | Prisma.StaffBranchAccessCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.StaffBranchAccessIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type StaffBranchAccessUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffBranchAccessSelect<ExtArgs> | null;
    omit?: Prisma.StaffBranchAccessOmit<ExtArgs> | null;
    include?: Prisma.StaffBranchAccessInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.StaffBranchAccessUpdateInput, Prisma.StaffBranchAccessUncheckedUpdateInput>;
    where: Prisma.StaffBranchAccessWhereUniqueInput;
};
export type StaffBranchAccessUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.StaffBranchAccessUpdateManyMutationInput, Prisma.StaffBranchAccessUncheckedUpdateManyInput>;
    where?: Prisma.StaffBranchAccessWhereInput;
    limit?: number;
};
export type StaffBranchAccessUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffBranchAccessSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.StaffBranchAccessOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.StaffBranchAccessUpdateManyMutationInput, Prisma.StaffBranchAccessUncheckedUpdateManyInput>;
    where?: Prisma.StaffBranchAccessWhereInput;
    limit?: number;
    include?: Prisma.StaffBranchAccessIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type StaffBranchAccessUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffBranchAccessSelect<ExtArgs> | null;
    omit?: Prisma.StaffBranchAccessOmit<ExtArgs> | null;
    include?: Prisma.StaffBranchAccessInclude<ExtArgs> | null;
    where: Prisma.StaffBranchAccessWhereUniqueInput;
    create: Prisma.XOR<Prisma.StaffBranchAccessCreateInput, Prisma.StaffBranchAccessUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.StaffBranchAccessUpdateInput, Prisma.StaffBranchAccessUncheckedUpdateInput>;
};
export type StaffBranchAccessDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffBranchAccessSelect<ExtArgs> | null;
    omit?: Prisma.StaffBranchAccessOmit<ExtArgs> | null;
    include?: Prisma.StaffBranchAccessInclude<ExtArgs> | null;
    where: Prisma.StaffBranchAccessWhereUniqueInput;
};
export type StaffBranchAccessDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StaffBranchAccessWhereInput;
    limit?: number;
};
export type StaffBranchAccessDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffBranchAccessSelect<ExtArgs> | null;
    omit?: Prisma.StaffBranchAccessOmit<ExtArgs> | null;
    include?: Prisma.StaffBranchAccessInclude<ExtArgs> | null;
};
