import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type MemberBranchAccessModel = runtime.Types.Result.DefaultSelection<Prisma.$MemberBranchAccessPayload>;
export type AggregateMemberBranchAccess = {
    _count: MemberBranchAccessCountAggregateOutputType | null;
    _min: MemberBranchAccessMinAggregateOutputType | null;
    _max: MemberBranchAccessMaxAggregateOutputType | null;
};
export type MemberBranchAccessMinAggregateOutputType = {
    id: string | null;
    gymId: string | null;
    subscriptionId: string | null;
    branchId: string | null;
    createdAt: Date | null;
};
export type MemberBranchAccessMaxAggregateOutputType = {
    id: string | null;
    gymId: string | null;
    subscriptionId: string | null;
    branchId: string | null;
    createdAt: Date | null;
};
export type MemberBranchAccessCountAggregateOutputType = {
    id: number;
    gymId: number;
    subscriptionId: number;
    branchId: number;
    createdAt: number;
    _all: number;
};
export type MemberBranchAccessMinAggregateInputType = {
    id?: true;
    gymId?: true;
    subscriptionId?: true;
    branchId?: true;
    createdAt?: true;
};
export type MemberBranchAccessMaxAggregateInputType = {
    id?: true;
    gymId?: true;
    subscriptionId?: true;
    branchId?: true;
    createdAt?: true;
};
export type MemberBranchAccessCountAggregateInputType = {
    id?: true;
    gymId?: true;
    subscriptionId?: true;
    branchId?: true;
    createdAt?: true;
    _all?: true;
};
export type MemberBranchAccessAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MemberBranchAccessWhereInput;
    orderBy?: Prisma.MemberBranchAccessOrderByWithRelationInput | Prisma.MemberBranchAccessOrderByWithRelationInput[];
    cursor?: Prisma.MemberBranchAccessWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | MemberBranchAccessCountAggregateInputType;
    _min?: MemberBranchAccessMinAggregateInputType;
    _max?: MemberBranchAccessMaxAggregateInputType;
};
export type GetMemberBranchAccessAggregateType<T extends MemberBranchAccessAggregateArgs> = {
    [P in keyof T & keyof AggregateMemberBranchAccess]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMemberBranchAccess[P]> : Prisma.GetScalarType<T[P], AggregateMemberBranchAccess[P]>;
};
export type MemberBranchAccessGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MemberBranchAccessWhereInput;
    orderBy?: Prisma.MemberBranchAccessOrderByWithAggregationInput | Prisma.MemberBranchAccessOrderByWithAggregationInput[];
    by: Prisma.MemberBranchAccessScalarFieldEnum[] | Prisma.MemberBranchAccessScalarFieldEnum;
    having?: Prisma.MemberBranchAccessScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MemberBranchAccessCountAggregateInputType | true;
    _min?: MemberBranchAccessMinAggregateInputType;
    _max?: MemberBranchAccessMaxAggregateInputType;
};
export type MemberBranchAccessGroupByOutputType = {
    id: string;
    gymId: string;
    subscriptionId: string;
    branchId: string;
    createdAt: Date;
    _count: MemberBranchAccessCountAggregateOutputType | null;
    _min: MemberBranchAccessMinAggregateOutputType | null;
    _max: MemberBranchAccessMaxAggregateOutputType | null;
};
export type GetMemberBranchAccessGroupByPayload<T extends MemberBranchAccessGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MemberBranchAccessGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MemberBranchAccessGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MemberBranchAccessGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MemberBranchAccessGroupByOutputType[P]>;
}>>;
export type MemberBranchAccessWhereInput = {
    AND?: Prisma.MemberBranchAccessWhereInput | Prisma.MemberBranchAccessWhereInput[];
    OR?: Prisma.MemberBranchAccessWhereInput[];
    NOT?: Prisma.MemberBranchAccessWhereInput | Prisma.MemberBranchAccessWhereInput[];
    id?: Prisma.StringFilter<"MemberBranchAccess"> | string;
    gymId?: Prisma.StringFilter<"MemberBranchAccess"> | string;
    subscriptionId?: Prisma.StringFilter<"MemberBranchAccess"> | string;
    branchId?: Prisma.StringFilter<"MemberBranchAccess"> | string;
    createdAt?: Prisma.DateTimeFilter<"MemberBranchAccess"> | Date | string;
    subscription?: Prisma.XOR<Prisma.MemberSubscriptionScalarRelationFilter, Prisma.MemberSubscriptionWhereInput>;
    branch?: Prisma.XOR<Prisma.BranchScalarRelationFilter, Prisma.BranchWhereInput>;
};
export type MemberBranchAccessOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    gymId?: Prisma.SortOrder;
    subscriptionId?: Prisma.SortOrder;
    branchId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    subscription?: Prisma.MemberSubscriptionOrderByWithRelationInput;
    branch?: Prisma.BranchOrderByWithRelationInput;
};
export type MemberBranchAccessWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    subscriptionId_branchId?: Prisma.MemberBranchAccessSubscriptionIdBranchIdCompoundUniqueInput;
    AND?: Prisma.MemberBranchAccessWhereInput | Prisma.MemberBranchAccessWhereInput[];
    OR?: Prisma.MemberBranchAccessWhereInput[];
    NOT?: Prisma.MemberBranchAccessWhereInput | Prisma.MemberBranchAccessWhereInput[];
    gymId?: Prisma.StringFilter<"MemberBranchAccess"> | string;
    subscriptionId?: Prisma.StringFilter<"MemberBranchAccess"> | string;
    branchId?: Prisma.StringFilter<"MemberBranchAccess"> | string;
    createdAt?: Prisma.DateTimeFilter<"MemberBranchAccess"> | Date | string;
    subscription?: Prisma.XOR<Prisma.MemberSubscriptionScalarRelationFilter, Prisma.MemberSubscriptionWhereInput>;
    branch?: Prisma.XOR<Prisma.BranchScalarRelationFilter, Prisma.BranchWhereInput>;
}, "id" | "subscriptionId_branchId">;
export type MemberBranchAccessOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    gymId?: Prisma.SortOrder;
    subscriptionId?: Prisma.SortOrder;
    branchId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.MemberBranchAccessCountOrderByAggregateInput;
    _max?: Prisma.MemberBranchAccessMaxOrderByAggregateInput;
    _min?: Prisma.MemberBranchAccessMinOrderByAggregateInput;
};
export type MemberBranchAccessScalarWhereWithAggregatesInput = {
    AND?: Prisma.MemberBranchAccessScalarWhereWithAggregatesInput | Prisma.MemberBranchAccessScalarWhereWithAggregatesInput[];
    OR?: Prisma.MemberBranchAccessScalarWhereWithAggregatesInput[];
    NOT?: Prisma.MemberBranchAccessScalarWhereWithAggregatesInput | Prisma.MemberBranchAccessScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"MemberBranchAccess"> | string;
    gymId?: Prisma.StringWithAggregatesFilter<"MemberBranchAccess"> | string;
    subscriptionId?: Prisma.StringWithAggregatesFilter<"MemberBranchAccess"> | string;
    branchId?: Prisma.StringWithAggregatesFilter<"MemberBranchAccess"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"MemberBranchAccess"> | Date | string;
};
export type MemberBranchAccessCreateInput = {
    id?: string;
    createdAt?: Date | string;
    subscription: Prisma.MemberSubscriptionCreateNestedOneWithoutBranchesInput;
    branch: Prisma.BranchCreateNestedOneWithoutMemberBranchAccessInput;
};
export type MemberBranchAccessUncheckedCreateInput = {
    id?: string;
    gymId: string;
    subscriptionId: string;
    branchId: string;
    createdAt?: Date | string;
};
export type MemberBranchAccessUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    subscription?: Prisma.MemberSubscriptionUpdateOneRequiredWithoutBranchesNestedInput;
    branch?: Prisma.BranchUpdateOneRequiredWithoutMemberBranchAccessNestedInput;
};
export type MemberBranchAccessUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    gymId?: Prisma.StringFieldUpdateOperationsInput | string;
    subscriptionId?: Prisma.StringFieldUpdateOperationsInput | string;
    branchId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MemberBranchAccessCreateManyInput = {
    id?: string;
    gymId: string;
    subscriptionId: string;
    branchId: string;
    createdAt?: Date | string;
};
export type MemberBranchAccessUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MemberBranchAccessUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    gymId?: Prisma.StringFieldUpdateOperationsInput | string;
    subscriptionId?: Prisma.StringFieldUpdateOperationsInput | string;
    branchId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MemberBranchAccessListRelationFilter = {
    every?: Prisma.MemberBranchAccessWhereInput;
    some?: Prisma.MemberBranchAccessWhereInput;
    none?: Prisma.MemberBranchAccessWhereInput;
};
export type MemberBranchAccessOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type MemberBranchAccessSubscriptionIdBranchIdCompoundUniqueInput = {
    subscriptionId: string;
    branchId: string;
};
export type MemberBranchAccessCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    gymId?: Prisma.SortOrder;
    subscriptionId?: Prisma.SortOrder;
    branchId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type MemberBranchAccessMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    gymId?: Prisma.SortOrder;
    subscriptionId?: Prisma.SortOrder;
    branchId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type MemberBranchAccessMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    gymId?: Prisma.SortOrder;
    subscriptionId?: Prisma.SortOrder;
    branchId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type MemberBranchAccessCreateNestedManyWithoutBranchInput = {
    create?: Prisma.XOR<Prisma.MemberBranchAccessCreateWithoutBranchInput, Prisma.MemberBranchAccessUncheckedCreateWithoutBranchInput> | Prisma.MemberBranchAccessCreateWithoutBranchInput[] | Prisma.MemberBranchAccessUncheckedCreateWithoutBranchInput[];
    connectOrCreate?: Prisma.MemberBranchAccessCreateOrConnectWithoutBranchInput | Prisma.MemberBranchAccessCreateOrConnectWithoutBranchInput[];
    createMany?: Prisma.MemberBranchAccessCreateManyBranchInputEnvelope;
    connect?: Prisma.MemberBranchAccessWhereUniqueInput | Prisma.MemberBranchAccessWhereUniqueInput[];
};
export type MemberBranchAccessUncheckedCreateNestedManyWithoutBranchInput = {
    create?: Prisma.XOR<Prisma.MemberBranchAccessCreateWithoutBranchInput, Prisma.MemberBranchAccessUncheckedCreateWithoutBranchInput> | Prisma.MemberBranchAccessCreateWithoutBranchInput[] | Prisma.MemberBranchAccessUncheckedCreateWithoutBranchInput[];
    connectOrCreate?: Prisma.MemberBranchAccessCreateOrConnectWithoutBranchInput | Prisma.MemberBranchAccessCreateOrConnectWithoutBranchInput[];
    createMany?: Prisma.MemberBranchAccessCreateManyBranchInputEnvelope;
    connect?: Prisma.MemberBranchAccessWhereUniqueInput | Prisma.MemberBranchAccessWhereUniqueInput[];
};
export type MemberBranchAccessUpdateManyWithoutBranchNestedInput = {
    create?: Prisma.XOR<Prisma.MemberBranchAccessCreateWithoutBranchInput, Prisma.MemberBranchAccessUncheckedCreateWithoutBranchInput> | Prisma.MemberBranchAccessCreateWithoutBranchInput[] | Prisma.MemberBranchAccessUncheckedCreateWithoutBranchInput[];
    connectOrCreate?: Prisma.MemberBranchAccessCreateOrConnectWithoutBranchInput | Prisma.MemberBranchAccessCreateOrConnectWithoutBranchInput[];
    upsert?: Prisma.MemberBranchAccessUpsertWithWhereUniqueWithoutBranchInput | Prisma.MemberBranchAccessUpsertWithWhereUniqueWithoutBranchInput[];
    createMany?: Prisma.MemberBranchAccessCreateManyBranchInputEnvelope;
    set?: Prisma.MemberBranchAccessWhereUniqueInput | Prisma.MemberBranchAccessWhereUniqueInput[];
    disconnect?: Prisma.MemberBranchAccessWhereUniqueInput | Prisma.MemberBranchAccessWhereUniqueInput[];
    delete?: Prisma.MemberBranchAccessWhereUniqueInput | Prisma.MemberBranchAccessWhereUniqueInput[];
    connect?: Prisma.MemberBranchAccessWhereUniqueInput | Prisma.MemberBranchAccessWhereUniqueInput[];
    update?: Prisma.MemberBranchAccessUpdateWithWhereUniqueWithoutBranchInput | Prisma.MemberBranchAccessUpdateWithWhereUniqueWithoutBranchInput[];
    updateMany?: Prisma.MemberBranchAccessUpdateManyWithWhereWithoutBranchInput | Prisma.MemberBranchAccessUpdateManyWithWhereWithoutBranchInput[];
    deleteMany?: Prisma.MemberBranchAccessScalarWhereInput | Prisma.MemberBranchAccessScalarWhereInput[];
};
export type MemberBranchAccessUncheckedUpdateManyWithoutBranchNestedInput = {
    create?: Prisma.XOR<Prisma.MemberBranchAccessCreateWithoutBranchInput, Prisma.MemberBranchAccessUncheckedCreateWithoutBranchInput> | Prisma.MemberBranchAccessCreateWithoutBranchInput[] | Prisma.MemberBranchAccessUncheckedCreateWithoutBranchInput[];
    connectOrCreate?: Prisma.MemberBranchAccessCreateOrConnectWithoutBranchInput | Prisma.MemberBranchAccessCreateOrConnectWithoutBranchInput[];
    upsert?: Prisma.MemberBranchAccessUpsertWithWhereUniqueWithoutBranchInput | Prisma.MemberBranchAccessUpsertWithWhereUniqueWithoutBranchInput[];
    createMany?: Prisma.MemberBranchAccessCreateManyBranchInputEnvelope;
    set?: Prisma.MemberBranchAccessWhereUniqueInput | Prisma.MemberBranchAccessWhereUniqueInput[];
    disconnect?: Prisma.MemberBranchAccessWhereUniqueInput | Prisma.MemberBranchAccessWhereUniqueInput[];
    delete?: Prisma.MemberBranchAccessWhereUniqueInput | Prisma.MemberBranchAccessWhereUniqueInput[];
    connect?: Prisma.MemberBranchAccessWhereUniqueInput | Prisma.MemberBranchAccessWhereUniqueInput[];
    update?: Prisma.MemberBranchAccessUpdateWithWhereUniqueWithoutBranchInput | Prisma.MemberBranchAccessUpdateWithWhereUniqueWithoutBranchInput[];
    updateMany?: Prisma.MemberBranchAccessUpdateManyWithWhereWithoutBranchInput | Prisma.MemberBranchAccessUpdateManyWithWhereWithoutBranchInput[];
    deleteMany?: Prisma.MemberBranchAccessScalarWhereInput | Prisma.MemberBranchAccessScalarWhereInput[];
};
export type MemberBranchAccessCreateNestedManyWithoutSubscriptionInput = {
    create?: Prisma.XOR<Prisma.MemberBranchAccessCreateWithoutSubscriptionInput, Prisma.MemberBranchAccessUncheckedCreateWithoutSubscriptionInput> | Prisma.MemberBranchAccessCreateWithoutSubscriptionInput[] | Prisma.MemberBranchAccessUncheckedCreateWithoutSubscriptionInput[];
    connectOrCreate?: Prisma.MemberBranchAccessCreateOrConnectWithoutSubscriptionInput | Prisma.MemberBranchAccessCreateOrConnectWithoutSubscriptionInput[];
    createMany?: Prisma.MemberBranchAccessCreateManySubscriptionInputEnvelope;
    connect?: Prisma.MemberBranchAccessWhereUniqueInput | Prisma.MemberBranchAccessWhereUniqueInput[];
};
export type MemberBranchAccessUncheckedCreateNestedManyWithoutSubscriptionInput = {
    create?: Prisma.XOR<Prisma.MemberBranchAccessCreateWithoutSubscriptionInput, Prisma.MemberBranchAccessUncheckedCreateWithoutSubscriptionInput> | Prisma.MemberBranchAccessCreateWithoutSubscriptionInput[] | Prisma.MemberBranchAccessUncheckedCreateWithoutSubscriptionInput[];
    connectOrCreate?: Prisma.MemberBranchAccessCreateOrConnectWithoutSubscriptionInput | Prisma.MemberBranchAccessCreateOrConnectWithoutSubscriptionInput[];
    createMany?: Prisma.MemberBranchAccessCreateManySubscriptionInputEnvelope;
    connect?: Prisma.MemberBranchAccessWhereUniqueInput | Prisma.MemberBranchAccessWhereUniqueInput[];
};
export type MemberBranchAccessUpdateManyWithoutSubscriptionNestedInput = {
    create?: Prisma.XOR<Prisma.MemberBranchAccessCreateWithoutSubscriptionInput, Prisma.MemberBranchAccessUncheckedCreateWithoutSubscriptionInput> | Prisma.MemberBranchAccessCreateWithoutSubscriptionInput[] | Prisma.MemberBranchAccessUncheckedCreateWithoutSubscriptionInput[];
    connectOrCreate?: Prisma.MemberBranchAccessCreateOrConnectWithoutSubscriptionInput | Prisma.MemberBranchAccessCreateOrConnectWithoutSubscriptionInput[];
    upsert?: Prisma.MemberBranchAccessUpsertWithWhereUniqueWithoutSubscriptionInput | Prisma.MemberBranchAccessUpsertWithWhereUniqueWithoutSubscriptionInput[];
    createMany?: Prisma.MemberBranchAccessCreateManySubscriptionInputEnvelope;
    set?: Prisma.MemberBranchAccessWhereUniqueInput | Prisma.MemberBranchAccessWhereUniqueInput[];
    disconnect?: Prisma.MemberBranchAccessWhereUniqueInput | Prisma.MemberBranchAccessWhereUniqueInput[];
    delete?: Prisma.MemberBranchAccessWhereUniqueInput | Prisma.MemberBranchAccessWhereUniqueInput[];
    connect?: Prisma.MemberBranchAccessWhereUniqueInput | Prisma.MemberBranchAccessWhereUniqueInput[];
    update?: Prisma.MemberBranchAccessUpdateWithWhereUniqueWithoutSubscriptionInput | Prisma.MemberBranchAccessUpdateWithWhereUniqueWithoutSubscriptionInput[];
    updateMany?: Prisma.MemberBranchAccessUpdateManyWithWhereWithoutSubscriptionInput | Prisma.MemberBranchAccessUpdateManyWithWhereWithoutSubscriptionInput[];
    deleteMany?: Prisma.MemberBranchAccessScalarWhereInput | Prisma.MemberBranchAccessScalarWhereInput[];
};
export type MemberBranchAccessUncheckedUpdateManyWithoutSubscriptionNestedInput = {
    create?: Prisma.XOR<Prisma.MemberBranchAccessCreateWithoutSubscriptionInput, Prisma.MemberBranchAccessUncheckedCreateWithoutSubscriptionInput> | Prisma.MemberBranchAccessCreateWithoutSubscriptionInput[] | Prisma.MemberBranchAccessUncheckedCreateWithoutSubscriptionInput[];
    connectOrCreate?: Prisma.MemberBranchAccessCreateOrConnectWithoutSubscriptionInput | Prisma.MemberBranchAccessCreateOrConnectWithoutSubscriptionInput[];
    upsert?: Prisma.MemberBranchAccessUpsertWithWhereUniqueWithoutSubscriptionInput | Prisma.MemberBranchAccessUpsertWithWhereUniqueWithoutSubscriptionInput[];
    createMany?: Prisma.MemberBranchAccessCreateManySubscriptionInputEnvelope;
    set?: Prisma.MemberBranchAccessWhereUniqueInput | Prisma.MemberBranchAccessWhereUniqueInput[];
    disconnect?: Prisma.MemberBranchAccessWhereUniqueInput | Prisma.MemberBranchAccessWhereUniqueInput[];
    delete?: Prisma.MemberBranchAccessWhereUniqueInput | Prisma.MemberBranchAccessWhereUniqueInput[];
    connect?: Prisma.MemberBranchAccessWhereUniqueInput | Prisma.MemberBranchAccessWhereUniqueInput[];
    update?: Prisma.MemberBranchAccessUpdateWithWhereUniqueWithoutSubscriptionInput | Prisma.MemberBranchAccessUpdateWithWhereUniqueWithoutSubscriptionInput[];
    updateMany?: Prisma.MemberBranchAccessUpdateManyWithWhereWithoutSubscriptionInput | Prisma.MemberBranchAccessUpdateManyWithWhereWithoutSubscriptionInput[];
    deleteMany?: Prisma.MemberBranchAccessScalarWhereInput | Prisma.MemberBranchAccessScalarWhereInput[];
};
export type MemberBranchAccessCreateWithoutBranchInput = {
    id?: string;
    createdAt?: Date | string;
    subscription: Prisma.MemberSubscriptionCreateNestedOneWithoutBranchesInput;
};
export type MemberBranchAccessUncheckedCreateWithoutBranchInput = {
    id?: string;
    subscriptionId: string;
    createdAt?: Date | string;
};
export type MemberBranchAccessCreateOrConnectWithoutBranchInput = {
    where: Prisma.MemberBranchAccessWhereUniqueInput;
    create: Prisma.XOR<Prisma.MemberBranchAccessCreateWithoutBranchInput, Prisma.MemberBranchAccessUncheckedCreateWithoutBranchInput>;
};
export type MemberBranchAccessCreateManyBranchInputEnvelope = {
    data: Prisma.MemberBranchAccessCreateManyBranchInput | Prisma.MemberBranchAccessCreateManyBranchInput[];
    skipDuplicates?: boolean;
};
export type MemberBranchAccessUpsertWithWhereUniqueWithoutBranchInput = {
    where: Prisma.MemberBranchAccessWhereUniqueInput;
    update: Prisma.XOR<Prisma.MemberBranchAccessUpdateWithoutBranchInput, Prisma.MemberBranchAccessUncheckedUpdateWithoutBranchInput>;
    create: Prisma.XOR<Prisma.MemberBranchAccessCreateWithoutBranchInput, Prisma.MemberBranchAccessUncheckedCreateWithoutBranchInput>;
};
export type MemberBranchAccessUpdateWithWhereUniqueWithoutBranchInput = {
    where: Prisma.MemberBranchAccessWhereUniqueInput;
    data: Prisma.XOR<Prisma.MemberBranchAccessUpdateWithoutBranchInput, Prisma.MemberBranchAccessUncheckedUpdateWithoutBranchInput>;
};
export type MemberBranchAccessUpdateManyWithWhereWithoutBranchInput = {
    where: Prisma.MemberBranchAccessScalarWhereInput;
    data: Prisma.XOR<Prisma.MemberBranchAccessUpdateManyMutationInput, Prisma.MemberBranchAccessUncheckedUpdateManyWithoutBranchInput>;
};
export type MemberBranchAccessScalarWhereInput = {
    AND?: Prisma.MemberBranchAccessScalarWhereInput | Prisma.MemberBranchAccessScalarWhereInput[];
    OR?: Prisma.MemberBranchAccessScalarWhereInput[];
    NOT?: Prisma.MemberBranchAccessScalarWhereInput | Prisma.MemberBranchAccessScalarWhereInput[];
    id?: Prisma.StringFilter<"MemberBranchAccess"> | string;
    gymId?: Prisma.StringFilter<"MemberBranchAccess"> | string;
    subscriptionId?: Prisma.StringFilter<"MemberBranchAccess"> | string;
    branchId?: Prisma.StringFilter<"MemberBranchAccess"> | string;
    createdAt?: Prisma.DateTimeFilter<"MemberBranchAccess"> | Date | string;
};
export type MemberBranchAccessCreateWithoutSubscriptionInput = {
    id?: string;
    createdAt?: Date | string;
    branch: Prisma.BranchCreateNestedOneWithoutMemberBranchAccessInput;
};
export type MemberBranchAccessUncheckedCreateWithoutSubscriptionInput = {
    id?: string;
    branchId: string;
    createdAt?: Date | string;
};
export type MemberBranchAccessCreateOrConnectWithoutSubscriptionInput = {
    where: Prisma.MemberBranchAccessWhereUniqueInput;
    create: Prisma.XOR<Prisma.MemberBranchAccessCreateWithoutSubscriptionInput, Prisma.MemberBranchAccessUncheckedCreateWithoutSubscriptionInput>;
};
export type MemberBranchAccessCreateManySubscriptionInputEnvelope = {
    data: Prisma.MemberBranchAccessCreateManySubscriptionInput | Prisma.MemberBranchAccessCreateManySubscriptionInput[];
    skipDuplicates?: boolean;
};
export type MemberBranchAccessUpsertWithWhereUniqueWithoutSubscriptionInput = {
    where: Prisma.MemberBranchAccessWhereUniqueInput;
    update: Prisma.XOR<Prisma.MemberBranchAccessUpdateWithoutSubscriptionInput, Prisma.MemberBranchAccessUncheckedUpdateWithoutSubscriptionInput>;
    create: Prisma.XOR<Prisma.MemberBranchAccessCreateWithoutSubscriptionInput, Prisma.MemberBranchAccessUncheckedCreateWithoutSubscriptionInput>;
};
export type MemberBranchAccessUpdateWithWhereUniqueWithoutSubscriptionInput = {
    where: Prisma.MemberBranchAccessWhereUniqueInput;
    data: Prisma.XOR<Prisma.MemberBranchAccessUpdateWithoutSubscriptionInput, Prisma.MemberBranchAccessUncheckedUpdateWithoutSubscriptionInput>;
};
export type MemberBranchAccessUpdateManyWithWhereWithoutSubscriptionInput = {
    where: Prisma.MemberBranchAccessScalarWhereInput;
    data: Prisma.XOR<Prisma.MemberBranchAccessUpdateManyMutationInput, Prisma.MemberBranchAccessUncheckedUpdateManyWithoutSubscriptionInput>;
};
export type MemberBranchAccessCreateManyBranchInput = {
    id?: string;
    subscriptionId: string;
    createdAt?: Date | string;
};
export type MemberBranchAccessUpdateWithoutBranchInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    subscription?: Prisma.MemberSubscriptionUpdateOneRequiredWithoutBranchesNestedInput;
};
export type MemberBranchAccessUncheckedUpdateWithoutBranchInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subscriptionId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MemberBranchAccessUncheckedUpdateManyWithoutBranchInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    subscriptionId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MemberBranchAccessCreateManySubscriptionInput = {
    id?: string;
    branchId: string;
    createdAt?: Date | string;
};
export type MemberBranchAccessUpdateWithoutSubscriptionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    branch?: Prisma.BranchUpdateOneRequiredWithoutMemberBranchAccessNestedInput;
};
export type MemberBranchAccessUncheckedUpdateWithoutSubscriptionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    branchId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MemberBranchAccessUncheckedUpdateManyWithoutSubscriptionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    branchId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MemberBranchAccessSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    gymId?: boolean;
    subscriptionId?: boolean;
    branchId?: boolean;
    createdAt?: boolean;
    subscription?: boolean | Prisma.MemberSubscriptionDefaultArgs<ExtArgs>;
    branch?: boolean | Prisma.BranchDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["memberBranchAccess"]>;
export type MemberBranchAccessSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    gymId?: boolean;
    subscriptionId?: boolean;
    branchId?: boolean;
    createdAt?: boolean;
    subscription?: boolean | Prisma.MemberSubscriptionDefaultArgs<ExtArgs>;
    branch?: boolean | Prisma.BranchDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["memberBranchAccess"]>;
export type MemberBranchAccessSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    gymId?: boolean;
    subscriptionId?: boolean;
    branchId?: boolean;
    createdAt?: boolean;
    subscription?: boolean | Prisma.MemberSubscriptionDefaultArgs<ExtArgs>;
    branch?: boolean | Prisma.BranchDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["memberBranchAccess"]>;
export type MemberBranchAccessSelectScalar = {
    id?: boolean;
    gymId?: boolean;
    subscriptionId?: boolean;
    branchId?: boolean;
    createdAt?: boolean;
};
export type MemberBranchAccessOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "gymId" | "subscriptionId" | "branchId" | "createdAt", ExtArgs["result"]["memberBranchAccess"]>;
export type MemberBranchAccessInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    subscription?: boolean | Prisma.MemberSubscriptionDefaultArgs<ExtArgs>;
    branch?: boolean | Prisma.BranchDefaultArgs<ExtArgs>;
};
export type MemberBranchAccessIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    subscription?: boolean | Prisma.MemberSubscriptionDefaultArgs<ExtArgs>;
    branch?: boolean | Prisma.BranchDefaultArgs<ExtArgs>;
};
export type MemberBranchAccessIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    subscription?: boolean | Prisma.MemberSubscriptionDefaultArgs<ExtArgs>;
    branch?: boolean | Prisma.BranchDefaultArgs<ExtArgs>;
};
export type $MemberBranchAccessPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "MemberBranchAccess";
    objects: {
        subscription: Prisma.$MemberSubscriptionPayload<ExtArgs>;
        branch: Prisma.$BranchPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        gymId: string;
        subscriptionId: string;
        branchId: string;
        createdAt: Date;
    }, ExtArgs["result"]["memberBranchAccess"]>;
    composites: {};
};
export type MemberBranchAccessGetPayload<S extends boolean | null | undefined | MemberBranchAccessDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MemberBranchAccessPayload, S>;
export type MemberBranchAccessCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<MemberBranchAccessFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MemberBranchAccessCountAggregateInputType | true;
};
export interface MemberBranchAccessDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['MemberBranchAccess'];
        meta: {
            name: 'MemberBranchAccess';
        };
    };
    findUnique<T extends MemberBranchAccessFindUniqueArgs>(args: Prisma.SelectSubset<T, MemberBranchAccessFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MemberBranchAccessClient<runtime.Types.Result.GetResult<Prisma.$MemberBranchAccessPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends MemberBranchAccessFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MemberBranchAccessFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MemberBranchAccessClient<runtime.Types.Result.GetResult<Prisma.$MemberBranchAccessPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends MemberBranchAccessFindFirstArgs>(args?: Prisma.SelectSubset<T, MemberBranchAccessFindFirstArgs<ExtArgs>>): Prisma.Prisma__MemberBranchAccessClient<runtime.Types.Result.GetResult<Prisma.$MemberBranchAccessPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends MemberBranchAccessFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MemberBranchAccessFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MemberBranchAccessClient<runtime.Types.Result.GetResult<Prisma.$MemberBranchAccessPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends MemberBranchAccessFindManyArgs>(args?: Prisma.SelectSubset<T, MemberBranchAccessFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MemberBranchAccessPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends MemberBranchAccessCreateArgs>(args: Prisma.SelectSubset<T, MemberBranchAccessCreateArgs<ExtArgs>>): Prisma.Prisma__MemberBranchAccessClient<runtime.Types.Result.GetResult<Prisma.$MemberBranchAccessPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends MemberBranchAccessCreateManyArgs>(args?: Prisma.SelectSubset<T, MemberBranchAccessCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends MemberBranchAccessCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, MemberBranchAccessCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MemberBranchAccessPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends MemberBranchAccessDeleteArgs>(args: Prisma.SelectSubset<T, MemberBranchAccessDeleteArgs<ExtArgs>>): Prisma.Prisma__MemberBranchAccessClient<runtime.Types.Result.GetResult<Prisma.$MemberBranchAccessPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends MemberBranchAccessUpdateArgs>(args: Prisma.SelectSubset<T, MemberBranchAccessUpdateArgs<ExtArgs>>): Prisma.Prisma__MemberBranchAccessClient<runtime.Types.Result.GetResult<Prisma.$MemberBranchAccessPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends MemberBranchAccessDeleteManyArgs>(args?: Prisma.SelectSubset<T, MemberBranchAccessDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends MemberBranchAccessUpdateManyArgs>(args: Prisma.SelectSubset<T, MemberBranchAccessUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends MemberBranchAccessUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, MemberBranchAccessUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MemberBranchAccessPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends MemberBranchAccessUpsertArgs>(args: Prisma.SelectSubset<T, MemberBranchAccessUpsertArgs<ExtArgs>>): Prisma.Prisma__MemberBranchAccessClient<runtime.Types.Result.GetResult<Prisma.$MemberBranchAccessPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends MemberBranchAccessCountArgs>(args?: Prisma.Subset<T, MemberBranchAccessCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MemberBranchAccessCountAggregateOutputType> : number>;
    aggregate<T extends MemberBranchAccessAggregateArgs>(args: Prisma.Subset<T, MemberBranchAccessAggregateArgs>): Prisma.PrismaPromise<GetMemberBranchAccessAggregateType<T>>;
    groupBy<T extends MemberBranchAccessGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: MemberBranchAccessGroupByArgs['orderBy'];
    } : {
        orderBy?: MemberBranchAccessGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, MemberBranchAccessGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMemberBranchAccessGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: MemberBranchAccessFieldRefs;
}
export interface Prisma__MemberBranchAccessClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    subscription<T extends Prisma.MemberSubscriptionDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MemberSubscriptionDefaultArgs<ExtArgs>>): Prisma.Prisma__MemberSubscriptionClient<runtime.Types.Result.GetResult<Prisma.$MemberSubscriptionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    branch<T extends Prisma.BranchDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.BranchDefaultArgs<ExtArgs>>): Prisma.Prisma__BranchClient<runtime.Types.Result.GetResult<Prisma.$BranchPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface MemberBranchAccessFieldRefs {
    readonly id: Prisma.FieldRef<"MemberBranchAccess", 'String'>;
    readonly gymId: Prisma.FieldRef<"MemberBranchAccess", 'String'>;
    readonly subscriptionId: Prisma.FieldRef<"MemberBranchAccess", 'String'>;
    readonly branchId: Prisma.FieldRef<"MemberBranchAccess", 'String'>;
    readonly createdAt: Prisma.FieldRef<"MemberBranchAccess", 'DateTime'>;
}
export type MemberBranchAccessFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MemberBranchAccessSelect<ExtArgs> | null;
    omit?: Prisma.MemberBranchAccessOmit<ExtArgs> | null;
    include?: Prisma.MemberBranchAccessInclude<ExtArgs> | null;
    where: Prisma.MemberBranchAccessWhereUniqueInput;
};
export type MemberBranchAccessFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MemberBranchAccessSelect<ExtArgs> | null;
    omit?: Prisma.MemberBranchAccessOmit<ExtArgs> | null;
    include?: Prisma.MemberBranchAccessInclude<ExtArgs> | null;
    where: Prisma.MemberBranchAccessWhereUniqueInput;
};
export type MemberBranchAccessFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MemberBranchAccessSelect<ExtArgs> | null;
    omit?: Prisma.MemberBranchAccessOmit<ExtArgs> | null;
    include?: Prisma.MemberBranchAccessInclude<ExtArgs> | null;
    where?: Prisma.MemberBranchAccessWhereInput;
    orderBy?: Prisma.MemberBranchAccessOrderByWithRelationInput | Prisma.MemberBranchAccessOrderByWithRelationInput[];
    cursor?: Prisma.MemberBranchAccessWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MemberBranchAccessScalarFieldEnum | Prisma.MemberBranchAccessScalarFieldEnum[];
};
export type MemberBranchAccessFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MemberBranchAccessSelect<ExtArgs> | null;
    omit?: Prisma.MemberBranchAccessOmit<ExtArgs> | null;
    include?: Prisma.MemberBranchAccessInclude<ExtArgs> | null;
    where?: Prisma.MemberBranchAccessWhereInput;
    orderBy?: Prisma.MemberBranchAccessOrderByWithRelationInput | Prisma.MemberBranchAccessOrderByWithRelationInput[];
    cursor?: Prisma.MemberBranchAccessWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MemberBranchAccessScalarFieldEnum | Prisma.MemberBranchAccessScalarFieldEnum[];
};
export type MemberBranchAccessFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MemberBranchAccessSelect<ExtArgs> | null;
    omit?: Prisma.MemberBranchAccessOmit<ExtArgs> | null;
    include?: Prisma.MemberBranchAccessInclude<ExtArgs> | null;
    where?: Prisma.MemberBranchAccessWhereInput;
    orderBy?: Prisma.MemberBranchAccessOrderByWithRelationInput | Prisma.MemberBranchAccessOrderByWithRelationInput[];
    cursor?: Prisma.MemberBranchAccessWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MemberBranchAccessScalarFieldEnum | Prisma.MemberBranchAccessScalarFieldEnum[];
};
export type MemberBranchAccessCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MemberBranchAccessSelect<ExtArgs> | null;
    omit?: Prisma.MemberBranchAccessOmit<ExtArgs> | null;
    include?: Prisma.MemberBranchAccessInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MemberBranchAccessCreateInput, Prisma.MemberBranchAccessUncheckedCreateInput>;
};
export type MemberBranchAccessCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.MemberBranchAccessCreateManyInput | Prisma.MemberBranchAccessCreateManyInput[];
    skipDuplicates?: boolean;
};
export type MemberBranchAccessCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MemberBranchAccessSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.MemberBranchAccessOmit<ExtArgs> | null;
    data: Prisma.MemberBranchAccessCreateManyInput | Prisma.MemberBranchAccessCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.MemberBranchAccessIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type MemberBranchAccessUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MemberBranchAccessSelect<ExtArgs> | null;
    omit?: Prisma.MemberBranchAccessOmit<ExtArgs> | null;
    include?: Prisma.MemberBranchAccessInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MemberBranchAccessUpdateInput, Prisma.MemberBranchAccessUncheckedUpdateInput>;
    where: Prisma.MemberBranchAccessWhereUniqueInput;
};
export type MemberBranchAccessUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.MemberBranchAccessUpdateManyMutationInput, Prisma.MemberBranchAccessUncheckedUpdateManyInput>;
    where?: Prisma.MemberBranchAccessWhereInput;
    limit?: number;
};
export type MemberBranchAccessUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MemberBranchAccessSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.MemberBranchAccessOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MemberBranchAccessUpdateManyMutationInput, Prisma.MemberBranchAccessUncheckedUpdateManyInput>;
    where?: Prisma.MemberBranchAccessWhereInput;
    limit?: number;
    include?: Prisma.MemberBranchAccessIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type MemberBranchAccessUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MemberBranchAccessSelect<ExtArgs> | null;
    omit?: Prisma.MemberBranchAccessOmit<ExtArgs> | null;
    include?: Prisma.MemberBranchAccessInclude<ExtArgs> | null;
    where: Prisma.MemberBranchAccessWhereUniqueInput;
    create: Prisma.XOR<Prisma.MemberBranchAccessCreateInput, Prisma.MemberBranchAccessUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.MemberBranchAccessUpdateInput, Prisma.MemberBranchAccessUncheckedUpdateInput>;
};
export type MemberBranchAccessDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MemberBranchAccessSelect<ExtArgs> | null;
    omit?: Prisma.MemberBranchAccessOmit<ExtArgs> | null;
    include?: Prisma.MemberBranchAccessInclude<ExtArgs> | null;
    where: Prisma.MemberBranchAccessWhereUniqueInput;
};
export type MemberBranchAccessDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MemberBranchAccessWhereInput;
    limit?: number;
};
export type MemberBranchAccessDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MemberBranchAccessSelect<ExtArgs> | null;
    omit?: Prisma.MemberBranchAccessOmit<ExtArgs> | null;
    include?: Prisma.MemberBranchAccessInclude<ExtArgs> | null;
};
