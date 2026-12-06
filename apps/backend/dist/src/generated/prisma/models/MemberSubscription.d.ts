import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type MemberSubscriptionModel = runtime.Types.Result.DefaultSelection<Prisma.$MemberSubscriptionPayload>;
export type AggregateMemberSubscription = {
    _count: MemberSubscriptionCountAggregateOutputType | null;
    _min: MemberSubscriptionMinAggregateOutputType | null;
    _max: MemberSubscriptionMaxAggregateOutputType | null;
};
export type MemberSubscriptionMinAggregateOutputType = {
    id: string | null;
    gymId: string | null;
    memberId: string | null;
    planId: string | null;
    accessType: $Enums.BranchAccess | null;
    status: $Enums.SubscriptionStatus | null;
    startDate: Date | null;
    endDate: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type MemberSubscriptionMaxAggregateOutputType = {
    id: string | null;
    gymId: string | null;
    memberId: string | null;
    planId: string | null;
    accessType: $Enums.BranchAccess | null;
    status: $Enums.SubscriptionStatus | null;
    startDate: Date | null;
    endDate: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type MemberSubscriptionCountAggregateOutputType = {
    id: number;
    gymId: number;
    memberId: number;
    planId: number;
    accessType: number;
    status: number;
    startDate: number;
    endDate: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type MemberSubscriptionMinAggregateInputType = {
    id?: true;
    gymId?: true;
    memberId?: true;
    planId?: true;
    accessType?: true;
    status?: true;
    startDate?: true;
    endDate?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type MemberSubscriptionMaxAggregateInputType = {
    id?: true;
    gymId?: true;
    memberId?: true;
    planId?: true;
    accessType?: true;
    status?: true;
    startDate?: true;
    endDate?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type MemberSubscriptionCountAggregateInputType = {
    id?: true;
    gymId?: true;
    memberId?: true;
    planId?: true;
    accessType?: true;
    status?: true;
    startDate?: true;
    endDate?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type MemberSubscriptionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MemberSubscriptionWhereInput;
    orderBy?: Prisma.MemberSubscriptionOrderByWithRelationInput | Prisma.MemberSubscriptionOrderByWithRelationInput[];
    cursor?: Prisma.MemberSubscriptionWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | MemberSubscriptionCountAggregateInputType;
    _min?: MemberSubscriptionMinAggregateInputType;
    _max?: MemberSubscriptionMaxAggregateInputType;
};
export type GetMemberSubscriptionAggregateType<T extends MemberSubscriptionAggregateArgs> = {
    [P in keyof T & keyof AggregateMemberSubscription]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMemberSubscription[P]> : Prisma.GetScalarType<T[P], AggregateMemberSubscription[P]>;
};
export type MemberSubscriptionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MemberSubscriptionWhereInput;
    orderBy?: Prisma.MemberSubscriptionOrderByWithAggregationInput | Prisma.MemberSubscriptionOrderByWithAggregationInput[];
    by: Prisma.MemberSubscriptionScalarFieldEnum[] | Prisma.MemberSubscriptionScalarFieldEnum;
    having?: Prisma.MemberSubscriptionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MemberSubscriptionCountAggregateInputType | true;
    _min?: MemberSubscriptionMinAggregateInputType;
    _max?: MemberSubscriptionMaxAggregateInputType;
};
export type MemberSubscriptionGroupByOutputType = {
    id: string;
    gymId: string;
    memberId: string;
    planId: string;
    accessType: $Enums.BranchAccess;
    status: $Enums.SubscriptionStatus;
    startDate: Date;
    endDate: Date;
    createdAt: Date;
    updatedAt: Date;
    _count: MemberSubscriptionCountAggregateOutputType | null;
    _min: MemberSubscriptionMinAggregateOutputType | null;
    _max: MemberSubscriptionMaxAggregateOutputType | null;
};
export type GetMemberSubscriptionGroupByPayload<T extends MemberSubscriptionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MemberSubscriptionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MemberSubscriptionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MemberSubscriptionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MemberSubscriptionGroupByOutputType[P]>;
}>>;
export type MemberSubscriptionWhereInput = {
    AND?: Prisma.MemberSubscriptionWhereInput | Prisma.MemberSubscriptionWhereInput[];
    OR?: Prisma.MemberSubscriptionWhereInput[];
    NOT?: Prisma.MemberSubscriptionWhereInput | Prisma.MemberSubscriptionWhereInput[];
    id?: Prisma.StringFilter<"MemberSubscription"> | string;
    gymId?: Prisma.StringFilter<"MemberSubscription"> | string;
    memberId?: Prisma.StringFilter<"MemberSubscription"> | string;
    planId?: Prisma.StringFilter<"MemberSubscription"> | string;
    accessType?: Prisma.EnumBranchAccessFilter<"MemberSubscription"> | $Enums.BranchAccess;
    status?: Prisma.EnumSubscriptionStatusFilter<"MemberSubscription"> | $Enums.SubscriptionStatus;
    startDate?: Prisma.DateTimeFilter<"MemberSubscription"> | Date | string;
    endDate?: Prisma.DateTimeFilter<"MemberSubscription"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"MemberSubscription"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"MemberSubscription"> | Date | string;
    payments?: Prisma.PaymentListRelationFilter;
    member?: Prisma.XOR<Prisma.MemberScalarRelationFilter, Prisma.MemberWhereInput>;
    plan?: Prisma.XOR<Prisma.MembershipPlanScalarRelationFilter, Prisma.MembershipPlanWhereInput>;
    branches?: Prisma.MemberBranchAccessListRelationFilter;
};
export type MemberSubscriptionOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    gymId?: Prisma.SortOrder;
    memberId?: Prisma.SortOrder;
    planId?: Prisma.SortOrder;
    accessType?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    endDate?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    payments?: Prisma.PaymentOrderByRelationAggregateInput;
    member?: Prisma.MemberOrderByWithRelationInput;
    plan?: Prisma.MembershipPlanOrderByWithRelationInput;
    branches?: Prisma.MemberBranchAccessOrderByRelationAggregateInput;
};
export type MemberSubscriptionWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    id_gymId?: Prisma.MemberSubscriptionIdGymIdCompoundUniqueInput;
    AND?: Prisma.MemberSubscriptionWhereInput | Prisma.MemberSubscriptionWhereInput[];
    OR?: Prisma.MemberSubscriptionWhereInput[];
    NOT?: Prisma.MemberSubscriptionWhereInput | Prisma.MemberSubscriptionWhereInput[];
    gymId?: Prisma.StringFilter<"MemberSubscription"> | string;
    memberId?: Prisma.StringFilter<"MemberSubscription"> | string;
    planId?: Prisma.StringFilter<"MemberSubscription"> | string;
    accessType?: Prisma.EnumBranchAccessFilter<"MemberSubscription"> | $Enums.BranchAccess;
    status?: Prisma.EnumSubscriptionStatusFilter<"MemberSubscription"> | $Enums.SubscriptionStatus;
    startDate?: Prisma.DateTimeFilter<"MemberSubscription"> | Date | string;
    endDate?: Prisma.DateTimeFilter<"MemberSubscription"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"MemberSubscription"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"MemberSubscription"> | Date | string;
    payments?: Prisma.PaymentListRelationFilter;
    member?: Prisma.XOR<Prisma.MemberScalarRelationFilter, Prisma.MemberWhereInput>;
    plan?: Prisma.XOR<Prisma.MembershipPlanScalarRelationFilter, Prisma.MembershipPlanWhereInput>;
    branches?: Prisma.MemberBranchAccessListRelationFilter;
}, "id" | "id_gymId">;
export type MemberSubscriptionOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    gymId?: Prisma.SortOrder;
    memberId?: Prisma.SortOrder;
    planId?: Prisma.SortOrder;
    accessType?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    endDate?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.MemberSubscriptionCountOrderByAggregateInput;
    _max?: Prisma.MemberSubscriptionMaxOrderByAggregateInput;
    _min?: Prisma.MemberSubscriptionMinOrderByAggregateInput;
};
export type MemberSubscriptionScalarWhereWithAggregatesInput = {
    AND?: Prisma.MemberSubscriptionScalarWhereWithAggregatesInput | Prisma.MemberSubscriptionScalarWhereWithAggregatesInput[];
    OR?: Prisma.MemberSubscriptionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.MemberSubscriptionScalarWhereWithAggregatesInput | Prisma.MemberSubscriptionScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"MemberSubscription"> | string;
    gymId?: Prisma.StringWithAggregatesFilter<"MemberSubscription"> | string;
    memberId?: Prisma.StringWithAggregatesFilter<"MemberSubscription"> | string;
    planId?: Prisma.StringWithAggregatesFilter<"MemberSubscription"> | string;
    accessType?: Prisma.EnumBranchAccessWithAggregatesFilter<"MemberSubscription"> | $Enums.BranchAccess;
    status?: Prisma.EnumSubscriptionStatusWithAggregatesFilter<"MemberSubscription"> | $Enums.SubscriptionStatus;
    startDate?: Prisma.DateTimeWithAggregatesFilter<"MemberSubscription"> | Date | string;
    endDate?: Prisma.DateTimeWithAggregatesFilter<"MemberSubscription"> | Date | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"MemberSubscription"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"MemberSubscription"> | Date | string;
};
export type MemberSubscriptionCreateInput = {
    id?: string;
    accessType: $Enums.BranchAccess;
    status?: $Enums.SubscriptionStatus;
    startDate: Date | string;
    endDate: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    payments?: Prisma.PaymentCreateNestedManyWithoutSubscriptionInput;
    member: Prisma.MemberCreateNestedOneWithoutSubscriptionsInput;
    plan: Prisma.MembershipPlanCreateNestedOneWithoutSubscriptionsInput;
    branches?: Prisma.MemberBranchAccessCreateNestedManyWithoutSubscriptionInput;
};
export type MemberSubscriptionUncheckedCreateInput = {
    id?: string;
    gymId: string;
    memberId: string;
    planId: string;
    accessType: $Enums.BranchAccess;
    status?: $Enums.SubscriptionStatus;
    startDate: Date | string;
    endDate: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutSubscriptionInput;
    branches?: Prisma.MemberBranchAccessUncheckedCreateNestedManyWithoutSubscriptionInput;
};
export type MemberSubscriptionUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    accessType?: Prisma.EnumBranchAccessFieldUpdateOperationsInput | $Enums.BranchAccess;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    payments?: Prisma.PaymentUpdateManyWithoutSubscriptionNestedInput;
    member?: Prisma.MemberUpdateOneRequiredWithoutSubscriptionsNestedInput;
    plan?: Prisma.MembershipPlanUpdateOneRequiredWithoutSubscriptionsNestedInput;
    branches?: Prisma.MemberBranchAccessUpdateManyWithoutSubscriptionNestedInput;
};
export type MemberSubscriptionUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    gymId?: Prisma.StringFieldUpdateOperationsInput | string;
    memberId?: Prisma.StringFieldUpdateOperationsInput | string;
    planId?: Prisma.StringFieldUpdateOperationsInput | string;
    accessType?: Prisma.EnumBranchAccessFieldUpdateOperationsInput | $Enums.BranchAccess;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutSubscriptionNestedInput;
    branches?: Prisma.MemberBranchAccessUncheckedUpdateManyWithoutSubscriptionNestedInput;
};
export type MemberSubscriptionCreateManyInput = {
    id?: string;
    gymId: string;
    memberId: string;
    planId: string;
    accessType: $Enums.BranchAccess;
    status?: $Enums.SubscriptionStatus;
    startDate: Date | string;
    endDate: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type MemberSubscriptionUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    accessType?: Prisma.EnumBranchAccessFieldUpdateOperationsInput | $Enums.BranchAccess;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MemberSubscriptionUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    gymId?: Prisma.StringFieldUpdateOperationsInput | string;
    memberId?: Prisma.StringFieldUpdateOperationsInput | string;
    planId?: Prisma.StringFieldUpdateOperationsInput | string;
    accessType?: Prisma.EnumBranchAccessFieldUpdateOperationsInput | $Enums.BranchAccess;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MemberSubscriptionListRelationFilter = {
    every?: Prisma.MemberSubscriptionWhereInput;
    some?: Prisma.MemberSubscriptionWhereInput;
    none?: Prisma.MemberSubscriptionWhereInput;
};
export type MemberSubscriptionOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type MemberSubscriptionIdGymIdCompoundUniqueInput = {
    id: string;
    gymId: string;
};
export type MemberSubscriptionCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    gymId?: Prisma.SortOrder;
    memberId?: Prisma.SortOrder;
    planId?: Prisma.SortOrder;
    accessType?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    endDate?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type MemberSubscriptionMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    gymId?: Prisma.SortOrder;
    memberId?: Prisma.SortOrder;
    planId?: Prisma.SortOrder;
    accessType?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    endDate?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type MemberSubscriptionMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    gymId?: Prisma.SortOrder;
    memberId?: Prisma.SortOrder;
    planId?: Prisma.SortOrder;
    accessType?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    endDate?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type MemberSubscriptionScalarRelationFilter = {
    is?: Prisma.MemberSubscriptionWhereInput;
    isNot?: Prisma.MemberSubscriptionWhereInput;
};
export type MemberSubscriptionCreateNestedManyWithoutMemberInput = {
    create?: Prisma.XOR<Prisma.MemberSubscriptionCreateWithoutMemberInput, Prisma.MemberSubscriptionUncheckedCreateWithoutMemberInput> | Prisma.MemberSubscriptionCreateWithoutMemberInput[] | Prisma.MemberSubscriptionUncheckedCreateWithoutMemberInput[];
    connectOrCreate?: Prisma.MemberSubscriptionCreateOrConnectWithoutMemberInput | Prisma.MemberSubscriptionCreateOrConnectWithoutMemberInput[];
    createMany?: Prisma.MemberSubscriptionCreateManyMemberInputEnvelope;
    connect?: Prisma.MemberSubscriptionWhereUniqueInput | Prisma.MemberSubscriptionWhereUniqueInput[];
};
export type MemberSubscriptionUncheckedCreateNestedManyWithoutMemberInput = {
    create?: Prisma.XOR<Prisma.MemberSubscriptionCreateWithoutMemberInput, Prisma.MemberSubscriptionUncheckedCreateWithoutMemberInput> | Prisma.MemberSubscriptionCreateWithoutMemberInput[] | Prisma.MemberSubscriptionUncheckedCreateWithoutMemberInput[];
    connectOrCreate?: Prisma.MemberSubscriptionCreateOrConnectWithoutMemberInput | Prisma.MemberSubscriptionCreateOrConnectWithoutMemberInput[];
    createMany?: Prisma.MemberSubscriptionCreateManyMemberInputEnvelope;
    connect?: Prisma.MemberSubscriptionWhereUniqueInput | Prisma.MemberSubscriptionWhereUniqueInput[];
};
export type MemberSubscriptionUpdateManyWithoutMemberNestedInput = {
    create?: Prisma.XOR<Prisma.MemberSubscriptionCreateWithoutMemberInput, Prisma.MemberSubscriptionUncheckedCreateWithoutMemberInput> | Prisma.MemberSubscriptionCreateWithoutMemberInput[] | Prisma.MemberSubscriptionUncheckedCreateWithoutMemberInput[];
    connectOrCreate?: Prisma.MemberSubscriptionCreateOrConnectWithoutMemberInput | Prisma.MemberSubscriptionCreateOrConnectWithoutMemberInput[];
    upsert?: Prisma.MemberSubscriptionUpsertWithWhereUniqueWithoutMemberInput | Prisma.MemberSubscriptionUpsertWithWhereUniqueWithoutMemberInput[];
    createMany?: Prisma.MemberSubscriptionCreateManyMemberInputEnvelope;
    set?: Prisma.MemberSubscriptionWhereUniqueInput | Prisma.MemberSubscriptionWhereUniqueInput[];
    disconnect?: Prisma.MemberSubscriptionWhereUniqueInput | Prisma.MemberSubscriptionWhereUniqueInput[];
    delete?: Prisma.MemberSubscriptionWhereUniqueInput | Prisma.MemberSubscriptionWhereUniqueInput[];
    connect?: Prisma.MemberSubscriptionWhereUniqueInput | Prisma.MemberSubscriptionWhereUniqueInput[];
    update?: Prisma.MemberSubscriptionUpdateWithWhereUniqueWithoutMemberInput | Prisma.MemberSubscriptionUpdateWithWhereUniqueWithoutMemberInput[];
    updateMany?: Prisma.MemberSubscriptionUpdateManyWithWhereWithoutMemberInput | Prisma.MemberSubscriptionUpdateManyWithWhereWithoutMemberInput[];
    deleteMany?: Prisma.MemberSubscriptionScalarWhereInput | Prisma.MemberSubscriptionScalarWhereInput[];
};
export type MemberSubscriptionUncheckedUpdateManyWithoutMemberNestedInput = {
    create?: Prisma.XOR<Prisma.MemberSubscriptionCreateWithoutMemberInput, Prisma.MemberSubscriptionUncheckedCreateWithoutMemberInput> | Prisma.MemberSubscriptionCreateWithoutMemberInput[] | Prisma.MemberSubscriptionUncheckedCreateWithoutMemberInput[];
    connectOrCreate?: Prisma.MemberSubscriptionCreateOrConnectWithoutMemberInput | Prisma.MemberSubscriptionCreateOrConnectWithoutMemberInput[];
    upsert?: Prisma.MemberSubscriptionUpsertWithWhereUniqueWithoutMemberInput | Prisma.MemberSubscriptionUpsertWithWhereUniqueWithoutMemberInput[];
    createMany?: Prisma.MemberSubscriptionCreateManyMemberInputEnvelope;
    set?: Prisma.MemberSubscriptionWhereUniqueInput | Prisma.MemberSubscriptionWhereUniqueInput[];
    disconnect?: Prisma.MemberSubscriptionWhereUniqueInput | Prisma.MemberSubscriptionWhereUniqueInput[];
    delete?: Prisma.MemberSubscriptionWhereUniqueInput | Prisma.MemberSubscriptionWhereUniqueInput[];
    connect?: Prisma.MemberSubscriptionWhereUniqueInput | Prisma.MemberSubscriptionWhereUniqueInput[];
    update?: Prisma.MemberSubscriptionUpdateWithWhereUniqueWithoutMemberInput | Prisma.MemberSubscriptionUpdateWithWhereUniqueWithoutMemberInput[];
    updateMany?: Prisma.MemberSubscriptionUpdateManyWithWhereWithoutMemberInput | Prisma.MemberSubscriptionUpdateManyWithWhereWithoutMemberInput[];
    deleteMany?: Prisma.MemberSubscriptionScalarWhereInput | Prisma.MemberSubscriptionScalarWhereInput[];
};
export type MemberSubscriptionCreateNestedManyWithoutPlanInput = {
    create?: Prisma.XOR<Prisma.MemberSubscriptionCreateWithoutPlanInput, Prisma.MemberSubscriptionUncheckedCreateWithoutPlanInput> | Prisma.MemberSubscriptionCreateWithoutPlanInput[] | Prisma.MemberSubscriptionUncheckedCreateWithoutPlanInput[];
    connectOrCreate?: Prisma.MemberSubscriptionCreateOrConnectWithoutPlanInput | Prisma.MemberSubscriptionCreateOrConnectWithoutPlanInput[];
    createMany?: Prisma.MemberSubscriptionCreateManyPlanInputEnvelope;
    connect?: Prisma.MemberSubscriptionWhereUniqueInput | Prisma.MemberSubscriptionWhereUniqueInput[];
};
export type MemberSubscriptionUncheckedCreateNestedManyWithoutPlanInput = {
    create?: Prisma.XOR<Prisma.MemberSubscriptionCreateWithoutPlanInput, Prisma.MemberSubscriptionUncheckedCreateWithoutPlanInput> | Prisma.MemberSubscriptionCreateWithoutPlanInput[] | Prisma.MemberSubscriptionUncheckedCreateWithoutPlanInput[];
    connectOrCreate?: Prisma.MemberSubscriptionCreateOrConnectWithoutPlanInput | Prisma.MemberSubscriptionCreateOrConnectWithoutPlanInput[];
    createMany?: Prisma.MemberSubscriptionCreateManyPlanInputEnvelope;
    connect?: Prisma.MemberSubscriptionWhereUniqueInput | Prisma.MemberSubscriptionWhereUniqueInput[];
};
export type MemberSubscriptionUpdateManyWithoutPlanNestedInput = {
    create?: Prisma.XOR<Prisma.MemberSubscriptionCreateWithoutPlanInput, Prisma.MemberSubscriptionUncheckedCreateWithoutPlanInput> | Prisma.MemberSubscriptionCreateWithoutPlanInput[] | Prisma.MemberSubscriptionUncheckedCreateWithoutPlanInput[];
    connectOrCreate?: Prisma.MemberSubscriptionCreateOrConnectWithoutPlanInput | Prisma.MemberSubscriptionCreateOrConnectWithoutPlanInput[];
    upsert?: Prisma.MemberSubscriptionUpsertWithWhereUniqueWithoutPlanInput | Prisma.MemberSubscriptionUpsertWithWhereUniqueWithoutPlanInput[];
    createMany?: Prisma.MemberSubscriptionCreateManyPlanInputEnvelope;
    set?: Prisma.MemberSubscriptionWhereUniqueInput | Prisma.MemberSubscriptionWhereUniqueInput[];
    disconnect?: Prisma.MemberSubscriptionWhereUniqueInput | Prisma.MemberSubscriptionWhereUniqueInput[];
    delete?: Prisma.MemberSubscriptionWhereUniqueInput | Prisma.MemberSubscriptionWhereUniqueInput[];
    connect?: Prisma.MemberSubscriptionWhereUniqueInput | Prisma.MemberSubscriptionWhereUniqueInput[];
    update?: Prisma.MemberSubscriptionUpdateWithWhereUniqueWithoutPlanInput | Prisma.MemberSubscriptionUpdateWithWhereUniqueWithoutPlanInput[];
    updateMany?: Prisma.MemberSubscriptionUpdateManyWithWhereWithoutPlanInput | Prisma.MemberSubscriptionUpdateManyWithWhereWithoutPlanInput[];
    deleteMany?: Prisma.MemberSubscriptionScalarWhereInput | Prisma.MemberSubscriptionScalarWhereInput[];
};
export type MemberSubscriptionUncheckedUpdateManyWithoutPlanNestedInput = {
    create?: Prisma.XOR<Prisma.MemberSubscriptionCreateWithoutPlanInput, Prisma.MemberSubscriptionUncheckedCreateWithoutPlanInput> | Prisma.MemberSubscriptionCreateWithoutPlanInput[] | Prisma.MemberSubscriptionUncheckedCreateWithoutPlanInput[];
    connectOrCreate?: Prisma.MemberSubscriptionCreateOrConnectWithoutPlanInput | Prisma.MemberSubscriptionCreateOrConnectWithoutPlanInput[];
    upsert?: Prisma.MemberSubscriptionUpsertWithWhereUniqueWithoutPlanInput | Prisma.MemberSubscriptionUpsertWithWhereUniqueWithoutPlanInput[];
    createMany?: Prisma.MemberSubscriptionCreateManyPlanInputEnvelope;
    set?: Prisma.MemberSubscriptionWhereUniqueInput | Prisma.MemberSubscriptionWhereUniqueInput[];
    disconnect?: Prisma.MemberSubscriptionWhereUniqueInput | Prisma.MemberSubscriptionWhereUniqueInput[];
    delete?: Prisma.MemberSubscriptionWhereUniqueInput | Prisma.MemberSubscriptionWhereUniqueInput[];
    connect?: Prisma.MemberSubscriptionWhereUniqueInput | Prisma.MemberSubscriptionWhereUniqueInput[];
    update?: Prisma.MemberSubscriptionUpdateWithWhereUniqueWithoutPlanInput | Prisma.MemberSubscriptionUpdateWithWhereUniqueWithoutPlanInput[];
    updateMany?: Prisma.MemberSubscriptionUpdateManyWithWhereWithoutPlanInput | Prisma.MemberSubscriptionUpdateManyWithWhereWithoutPlanInput[];
    deleteMany?: Prisma.MemberSubscriptionScalarWhereInput | Prisma.MemberSubscriptionScalarWhereInput[];
};
export type EnumSubscriptionStatusFieldUpdateOperationsInput = {
    set?: $Enums.SubscriptionStatus;
};
export type MemberSubscriptionCreateNestedOneWithoutBranchesInput = {
    create?: Prisma.XOR<Prisma.MemberSubscriptionCreateWithoutBranchesInput, Prisma.MemberSubscriptionUncheckedCreateWithoutBranchesInput>;
    connectOrCreate?: Prisma.MemberSubscriptionCreateOrConnectWithoutBranchesInput;
    connect?: Prisma.MemberSubscriptionWhereUniqueInput;
};
export type MemberSubscriptionUpdateOneRequiredWithoutBranchesNestedInput = {
    create?: Prisma.XOR<Prisma.MemberSubscriptionCreateWithoutBranchesInput, Prisma.MemberSubscriptionUncheckedCreateWithoutBranchesInput>;
    connectOrCreate?: Prisma.MemberSubscriptionCreateOrConnectWithoutBranchesInput;
    upsert?: Prisma.MemberSubscriptionUpsertWithoutBranchesInput;
    connect?: Prisma.MemberSubscriptionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MemberSubscriptionUpdateToOneWithWhereWithoutBranchesInput, Prisma.MemberSubscriptionUpdateWithoutBranchesInput>, Prisma.MemberSubscriptionUncheckedUpdateWithoutBranchesInput>;
};
export type MemberSubscriptionCreateNestedOneWithoutPaymentsInput = {
    create?: Prisma.XOR<Prisma.MemberSubscriptionCreateWithoutPaymentsInput, Prisma.MemberSubscriptionUncheckedCreateWithoutPaymentsInput>;
    connectOrCreate?: Prisma.MemberSubscriptionCreateOrConnectWithoutPaymentsInput;
    connect?: Prisma.MemberSubscriptionWhereUniqueInput;
};
export type MemberSubscriptionUpdateOneRequiredWithoutPaymentsNestedInput = {
    create?: Prisma.XOR<Prisma.MemberSubscriptionCreateWithoutPaymentsInput, Prisma.MemberSubscriptionUncheckedCreateWithoutPaymentsInput>;
    connectOrCreate?: Prisma.MemberSubscriptionCreateOrConnectWithoutPaymentsInput;
    upsert?: Prisma.MemberSubscriptionUpsertWithoutPaymentsInput;
    connect?: Prisma.MemberSubscriptionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MemberSubscriptionUpdateToOneWithWhereWithoutPaymentsInput, Prisma.MemberSubscriptionUpdateWithoutPaymentsInput>, Prisma.MemberSubscriptionUncheckedUpdateWithoutPaymentsInput>;
};
export type MemberSubscriptionCreateWithoutMemberInput = {
    id?: string;
    accessType: $Enums.BranchAccess;
    status?: $Enums.SubscriptionStatus;
    startDate: Date | string;
    endDate: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    payments?: Prisma.PaymentCreateNestedManyWithoutSubscriptionInput;
    plan: Prisma.MembershipPlanCreateNestedOneWithoutSubscriptionsInput;
    branches?: Prisma.MemberBranchAccessCreateNestedManyWithoutSubscriptionInput;
};
export type MemberSubscriptionUncheckedCreateWithoutMemberInput = {
    id?: string;
    planId: string;
    accessType: $Enums.BranchAccess;
    status?: $Enums.SubscriptionStatus;
    startDate: Date | string;
    endDate: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutSubscriptionInput;
    branches?: Prisma.MemberBranchAccessUncheckedCreateNestedManyWithoutSubscriptionInput;
};
export type MemberSubscriptionCreateOrConnectWithoutMemberInput = {
    where: Prisma.MemberSubscriptionWhereUniqueInput;
    create: Prisma.XOR<Prisma.MemberSubscriptionCreateWithoutMemberInput, Prisma.MemberSubscriptionUncheckedCreateWithoutMemberInput>;
};
export type MemberSubscriptionCreateManyMemberInputEnvelope = {
    data: Prisma.MemberSubscriptionCreateManyMemberInput | Prisma.MemberSubscriptionCreateManyMemberInput[];
    skipDuplicates?: boolean;
};
export type MemberSubscriptionUpsertWithWhereUniqueWithoutMemberInput = {
    where: Prisma.MemberSubscriptionWhereUniqueInput;
    update: Prisma.XOR<Prisma.MemberSubscriptionUpdateWithoutMemberInput, Prisma.MemberSubscriptionUncheckedUpdateWithoutMemberInput>;
    create: Prisma.XOR<Prisma.MemberSubscriptionCreateWithoutMemberInput, Prisma.MemberSubscriptionUncheckedCreateWithoutMemberInput>;
};
export type MemberSubscriptionUpdateWithWhereUniqueWithoutMemberInput = {
    where: Prisma.MemberSubscriptionWhereUniqueInput;
    data: Prisma.XOR<Prisma.MemberSubscriptionUpdateWithoutMemberInput, Prisma.MemberSubscriptionUncheckedUpdateWithoutMemberInput>;
};
export type MemberSubscriptionUpdateManyWithWhereWithoutMemberInput = {
    where: Prisma.MemberSubscriptionScalarWhereInput;
    data: Prisma.XOR<Prisma.MemberSubscriptionUpdateManyMutationInput, Prisma.MemberSubscriptionUncheckedUpdateManyWithoutMemberInput>;
};
export type MemberSubscriptionScalarWhereInput = {
    AND?: Prisma.MemberSubscriptionScalarWhereInput | Prisma.MemberSubscriptionScalarWhereInput[];
    OR?: Prisma.MemberSubscriptionScalarWhereInput[];
    NOT?: Prisma.MemberSubscriptionScalarWhereInput | Prisma.MemberSubscriptionScalarWhereInput[];
    id?: Prisma.StringFilter<"MemberSubscription"> | string;
    gymId?: Prisma.StringFilter<"MemberSubscription"> | string;
    memberId?: Prisma.StringFilter<"MemberSubscription"> | string;
    planId?: Prisma.StringFilter<"MemberSubscription"> | string;
    accessType?: Prisma.EnumBranchAccessFilter<"MemberSubscription"> | $Enums.BranchAccess;
    status?: Prisma.EnumSubscriptionStatusFilter<"MemberSubscription"> | $Enums.SubscriptionStatus;
    startDate?: Prisma.DateTimeFilter<"MemberSubscription"> | Date | string;
    endDate?: Prisma.DateTimeFilter<"MemberSubscription"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"MemberSubscription"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"MemberSubscription"> | Date | string;
};
export type MemberSubscriptionCreateWithoutPlanInput = {
    id?: string;
    accessType: $Enums.BranchAccess;
    status?: $Enums.SubscriptionStatus;
    startDate: Date | string;
    endDate: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    payments?: Prisma.PaymentCreateNestedManyWithoutSubscriptionInput;
    member: Prisma.MemberCreateNestedOneWithoutSubscriptionsInput;
    branches?: Prisma.MemberBranchAccessCreateNestedManyWithoutSubscriptionInput;
};
export type MemberSubscriptionUncheckedCreateWithoutPlanInput = {
    id?: string;
    memberId: string;
    accessType: $Enums.BranchAccess;
    status?: $Enums.SubscriptionStatus;
    startDate: Date | string;
    endDate: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutSubscriptionInput;
    branches?: Prisma.MemberBranchAccessUncheckedCreateNestedManyWithoutSubscriptionInput;
};
export type MemberSubscriptionCreateOrConnectWithoutPlanInput = {
    where: Prisma.MemberSubscriptionWhereUniqueInput;
    create: Prisma.XOR<Prisma.MemberSubscriptionCreateWithoutPlanInput, Prisma.MemberSubscriptionUncheckedCreateWithoutPlanInput>;
};
export type MemberSubscriptionCreateManyPlanInputEnvelope = {
    data: Prisma.MemberSubscriptionCreateManyPlanInput | Prisma.MemberSubscriptionCreateManyPlanInput[];
    skipDuplicates?: boolean;
};
export type MemberSubscriptionUpsertWithWhereUniqueWithoutPlanInput = {
    where: Prisma.MemberSubscriptionWhereUniqueInput;
    update: Prisma.XOR<Prisma.MemberSubscriptionUpdateWithoutPlanInput, Prisma.MemberSubscriptionUncheckedUpdateWithoutPlanInput>;
    create: Prisma.XOR<Prisma.MemberSubscriptionCreateWithoutPlanInput, Prisma.MemberSubscriptionUncheckedCreateWithoutPlanInput>;
};
export type MemberSubscriptionUpdateWithWhereUniqueWithoutPlanInput = {
    where: Prisma.MemberSubscriptionWhereUniqueInput;
    data: Prisma.XOR<Prisma.MemberSubscriptionUpdateWithoutPlanInput, Prisma.MemberSubscriptionUncheckedUpdateWithoutPlanInput>;
};
export type MemberSubscriptionUpdateManyWithWhereWithoutPlanInput = {
    where: Prisma.MemberSubscriptionScalarWhereInput;
    data: Prisma.XOR<Prisma.MemberSubscriptionUpdateManyMutationInput, Prisma.MemberSubscriptionUncheckedUpdateManyWithoutPlanInput>;
};
export type MemberSubscriptionCreateWithoutBranchesInput = {
    id?: string;
    accessType: $Enums.BranchAccess;
    status?: $Enums.SubscriptionStatus;
    startDate: Date | string;
    endDate: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    payments?: Prisma.PaymentCreateNestedManyWithoutSubscriptionInput;
    member: Prisma.MemberCreateNestedOneWithoutSubscriptionsInput;
    plan: Prisma.MembershipPlanCreateNestedOneWithoutSubscriptionsInput;
};
export type MemberSubscriptionUncheckedCreateWithoutBranchesInput = {
    id?: string;
    gymId: string;
    memberId: string;
    planId: string;
    accessType: $Enums.BranchAccess;
    status?: $Enums.SubscriptionStatus;
    startDate: Date | string;
    endDate: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutSubscriptionInput;
};
export type MemberSubscriptionCreateOrConnectWithoutBranchesInput = {
    where: Prisma.MemberSubscriptionWhereUniqueInput;
    create: Prisma.XOR<Prisma.MemberSubscriptionCreateWithoutBranchesInput, Prisma.MemberSubscriptionUncheckedCreateWithoutBranchesInput>;
};
export type MemberSubscriptionUpsertWithoutBranchesInput = {
    update: Prisma.XOR<Prisma.MemberSubscriptionUpdateWithoutBranchesInput, Prisma.MemberSubscriptionUncheckedUpdateWithoutBranchesInput>;
    create: Prisma.XOR<Prisma.MemberSubscriptionCreateWithoutBranchesInput, Prisma.MemberSubscriptionUncheckedCreateWithoutBranchesInput>;
    where?: Prisma.MemberSubscriptionWhereInput;
};
export type MemberSubscriptionUpdateToOneWithWhereWithoutBranchesInput = {
    where?: Prisma.MemberSubscriptionWhereInput;
    data: Prisma.XOR<Prisma.MemberSubscriptionUpdateWithoutBranchesInput, Prisma.MemberSubscriptionUncheckedUpdateWithoutBranchesInput>;
};
export type MemberSubscriptionUpdateWithoutBranchesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    accessType?: Prisma.EnumBranchAccessFieldUpdateOperationsInput | $Enums.BranchAccess;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    payments?: Prisma.PaymentUpdateManyWithoutSubscriptionNestedInput;
    member?: Prisma.MemberUpdateOneRequiredWithoutSubscriptionsNestedInput;
    plan?: Prisma.MembershipPlanUpdateOneRequiredWithoutSubscriptionsNestedInput;
};
export type MemberSubscriptionUncheckedUpdateWithoutBranchesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    gymId?: Prisma.StringFieldUpdateOperationsInput | string;
    memberId?: Prisma.StringFieldUpdateOperationsInput | string;
    planId?: Prisma.StringFieldUpdateOperationsInput | string;
    accessType?: Prisma.EnumBranchAccessFieldUpdateOperationsInput | $Enums.BranchAccess;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutSubscriptionNestedInput;
};
export type MemberSubscriptionCreateWithoutPaymentsInput = {
    id?: string;
    accessType: $Enums.BranchAccess;
    status?: $Enums.SubscriptionStatus;
    startDate: Date | string;
    endDate: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    member: Prisma.MemberCreateNestedOneWithoutSubscriptionsInput;
    plan: Prisma.MembershipPlanCreateNestedOneWithoutSubscriptionsInput;
    branches?: Prisma.MemberBranchAccessCreateNestedManyWithoutSubscriptionInput;
};
export type MemberSubscriptionUncheckedCreateWithoutPaymentsInput = {
    id?: string;
    gymId: string;
    memberId: string;
    planId: string;
    accessType: $Enums.BranchAccess;
    status?: $Enums.SubscriptionStatus;
    startDate: Date | string;
    endDate: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    branches?: Prisma.MemberBranchAccessUncheckedCreateNestedManyWithoutSubscriptionInput;
};
export type MemberSubscriptionCreateOrConnectWithoutPaymentsInput = {
    where: Prisma.MemberSubscriptionWhereUniqueInput;
    create: Prisma.XOR<Prisma.MemberSubscriptionCreateWithoutPaymentsInput, Prisma.MemberSubscriptionUncheckedCreateWithoutPaymentsInput>;
};
export type MemberSubscriptionUpsertWithoutPaymentsInput = {
    update: Prisma.XOR<Prisma.MemberSubscriptionUpdateWithoutPaymentsInput, Prisma.MemberSubscriptionUncheckedUpdateWithoutPaymentsInput>;
    create: Prisma.XOR<Prisma.MemberSubscriptionCreateWithoutPaymentsInput, Prisma.MemberSubscriptionUncheckedCreateWithoutPaymentsInput>;
    where?: Prisma.MemberSubscriptionWhereInput;
};
export type MemberSubscriptionUpdateToOneWithWhereWithoutPaymentsInput = {
    where?: Prisma.MemberSubscriptionWhereInput;
    data: Prisma.XOR<Prisma.MemberSubscriptionUpdateWithoutPaymentsInput, Prisma.MemberSubscriptionUncheckedUpdateWithoutPaymentsInput>;
};
export type MemberSubscriptionUpdateWithoutPaymentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    accessType?: Prisma.EnumBranchAccessFieldUpdateOperationsInput | $Enums.BranchAccess;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    member?: Prisma.MemberUpdateOneRequiredWithoutSubscriptionsNestedInput;
    plan?: Prisma.MembershipPlanUpdateOneRequiredWithoutSubscriptionsNestedInput;
    branches?: Prisma.MemberBranchAccessUpdateManyWithoutSubscriptionNestedInput;
};
export type MemberSubscriptionUncheckedUpdateWithoutPaymentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    gymId?: Prisma.StringFieldUpdateOperationsInput | string;
    memberId?: Prisma.StringFieldUpdateOperationsInput | string;
    planId?: Prisma.StringFieldUpdateOperationsInput | string;
    accessType?: Prisma.EnumBranchAccessFieldUpdateOperationsInput | $Enums.BranchAccess;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    branches?: Prisma.MemberBranchAccessUncheckedUpdateManyWithoutSubscriptionNestedInput;
};
export type MemberSubscriptionCreateManyMemberInput = {
    id?: string;
    planId: string;
    accessType: $Enums.BranchAccess;
    status?: $Enums.SubscriptionStatus;
    startDate: Date | string;
    endDate: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type MemberSubscriptionUpdateWithoutMemberInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    accessType?: Prisma.EnumBranchAccessFieldUpdateOperationsInput | $Enums.BranchAccess;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    payments?: Prisma.PaymentUpdateManyWithoutSubscriptionNestedInput;
    plan?: Prisma.MembershipPlanUpdateOneRequiredWithoutSubscriptionsNestedInput;
    branches?: Prisma.MemberBranchAccessUpdateManyWithoutSubscriptionNestedInput;
};
export type MemberSubscriptionUncheckedUpdateWithoutMemberInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    planId?: Prisma.StringFieldUpdateOperationsInput | string;
    accessType?: Prisma.EnumBranchAccessFieldUpdateOperationsInput | $Enums.BranchAccess;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutSubscriptionNestedInput;
    branches?: Prisma.MemberBranchAccessUncheckedUpdateManyWithoutSubscriptionNestedInput;
};
export type MemberSubscriptionUncheckedUpdateManyWithoutMemberInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    planId?: Prisma.StringFieldUpdateOperationsInput | string;
    accessType?: Prisma.EnumBranchAccessFieldUpdateOperationsInput | $Enums.BranchAccess;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MemberSubscriptionCreateManyPlanInput = {
    id?: string;
    memberId: string;
    accessType: $Enums.BranchAccess;
    status?: $Enums.SubscriptionStatus;
    startDate: Date | string;
    endDate: Date | string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type MemberSubscriptionUpdateWithoutPlanInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    accessType?: Prisma.EnumBranchAccessFieldUpdateOperationsInput | $Enums.BranchAccess;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    payments?: Prisma.PaymentUpdateManyWithoutSubscriptionNestedInput;
    member?: Prisma.MemberUpdateOneRequiredWithoutSubscriptionsNestedInput;
    branches?: Prisma.MemberBranchAccessUpdateManyWithoutSubscriptionNestedInput;
};
export type MemberSubscriptionUncheckedUpdateWithoutPlanInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    memberId?: Prisma.StringFieldUpdateOperationsInput | string;
    accessType?: Prisma.EnumBranchAccessFieldUpdateOperationsInput | $Enums.BranchAccess;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutSubscriptionNestedInput;
    branches?: Prisma.MemberBranchAccessUncheckedUpdateManyWithoutSubscriptionNestedInput;
};
export type MemberSubscriptionUncheckedUpdateManyWithoutPlanInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    memberId?: Prisma.StringFieldUpdateOperationsInput | string;
    accessType?: Prisma.EnumBranchAccessFieldUpdateOperationsInput | $Enums.BranchAccess;
    status?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    startDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MemberSubscriptionCountOutputType = {
    payments: number;
    branches: number;
};
export type MemberSubscriptionCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    payments?: boolean | MemberSubscriptionCountOutputTypeCountPaymentsArgs;
    branches?: boolean | MemberSubscriptionCountOutputTypeCountBranchesArgs;
};
export type MemberSubscriptionCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MemberSubscriptionCountOutputTypeSelect<ExtArgs> | null;
};
export type MemberSubscriptionCountOutputTypeCountPaymentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PaymentWhereInput;
};
export type MemberSubscriptionCountOutputTypeCountBranchesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MemberBranchAccessWhereInput;
};
export type MemberSubscriptionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    gymId?: boolean;
    memberId?: boolean;
    planId?: boolean;
    accessType?: boolean;
    status?: boolean;
    startDate?: boolean;
    endDate?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    payments?: boolean | Prisma.MemberSubscription$paymentsArgs<ExtArgs>;
    member?: boolean | Prisma.MemberDefaultArgs<ExtArgs>;
    plan?: boolean | Prisma.MembershipPlanDefaultArgs<ExtArgs>;
    branches?: boolean | Prisma.MemberSubscription$branchesArgs<ExtArgs>;
    _count?: boolean | Prisma.MemberSubscriptionCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["memberSubscription"]>;
export type MemberSubscriptionSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    gymId?: boolean;
    memberId?: boolean;
    planId?: boolean;
    accessType?: boolean;
    status?: boolean;
    startDate?: boolean;
    endDate?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    member?: boolean | Prisma.MemberDefaultArgs<ExtArgs>;
    plan?: boolean | Prisma.MembershipPlanDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["memberSubscription"]>;
export type MemberSubscriptionSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    gymId?: boolean;
    memberId?: boolean;
    planId?: boolean;
    accessType?: boolean;
    status?: boolean;
    startDate?: boolean;
    endDate?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    member?: boolean | Prisma.MemberDefaultArgs<ExtArgs>;
    plan?: boolean | Prisma.MembershipPlanDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["memberSubscription"]>;
export type MemberSubscriptionSelectScalar = {
    id?: boolean;
    gymId?: boolean;
    memberId?: boolean;
    planId?: boolean;
    accessType?: boolean;
    status?: boolean;
    startDate?: boolean;
    endDate?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type MemberSubscriptionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "gymId" | "memberId" | "planId" | "accessType" | "status" | "startDate" | "endDate" | "createdAt" | "updatedAt", ExtArgs["result"]["memberSubscription"]>;
export type MemberSubscriptionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    payments?: boolean | Prisma.MemberSubscription$paymentsArgs<ExtArgs>;
    member?: boolean | Prisma.MemberDefaultArgs<ExtArgs>;
    plan?: boolean | Prisma.MembershipPlanDefaultArgs<ExtArgs>;
    branches?: boolean | Prisma.MemberSubscription$branchesArgs<ExtArgs>;
    _count?: boolean | Prisma.MemberSubscriptionCountOutputTypeDefaultArgs<ExtArgs>;
};
export type MemberSubscriptionIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    member?: boolean | Prisma.MemberDefaultArgs<ExtArgs>;
    plan?: boolean | Prisma.MembershipPlanDefaultArgs<ExtArgs>;
};
export type MemberSubscriptionIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    member?: boolean | Prisma.MemberDefaultArgs<ExtArgs>;
    plan?: boolean | Prisma.MembershipPlanDefaultArgs<ExtArgs>;
};
export type $MemberSubscriptionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "MemberSubscription";
    objects: {
        payments: Prisma.$PaymentPayload<ExtArgs>[];
        member: Prisma.$MemberPayload<ExtArgs>;
        plan: Prisma.$MembershipPlanPayload<ExtArgs>;
        branches: Prisma.$MemberBranchAccessPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        gymId: string;
        memberId: string;
        planId: string;
        accessType: $Enums.BranchAccess;
        status: $Enums.SubscriptionStatus;
        startDate: Date;
        endDate: Date;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["memberSubscription"]>;
    composites: {};
};
export type MemberSubscriptionGetPayload<S extends boolean | null | undefined | MemberSubscriptionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MemberSubscriptionPayload, S>;
export type MemberSubscriptionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<MemberSubscriptionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MemberSubscriptionCountAggregateInputType | true;
};
export interface MemberSubscriptionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['MemberSubscription'];
        meta: {
            name: 'MemberSubscription';
        };
    };
    findUnique<T extends MemberSubscriptionFindUniqueArgs>(args: Prisma.SelectSubset<T, MemberSubscriptionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MemberSubscriptionClient<runtime.Types.Result.GetResult<Prisma.$MemberSubscriptionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends MemberSubscriptionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MemberSubscriptionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MemberSubscriptionClient<runtime.Types.Result.GetResult<Prisma.$MemberSubscriptionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends MemberSubscriptionFindFirstArgs>(args?: Prisma.SelectSubset<T, MemberSubscriptionFindFirstArgs<ExtArgs>>): Prisma.Prisma__MemberSubscriptionClient<runtime.Types.Result.GetResult<Prisma.$MemberSubscriptionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends MemberSubscriptionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MemberSubscriptionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MemberSubscriptionClient<runtime.Types.Result.GetResult<Prisma.$MemberSubscriptionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends MemberSubscriptionFindManyArgs>(args?: Prisma.SelectSubset<T, MemberSubscriptionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MemberSubscriptionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends MemberSubscriptionCreateArgs>(args: Prisma.SelectSubset<T, MemberSubscriptionCreateArgs<ExtArgs>>): Prisma.Prisma__MemberSubscriptionClient<runtime.Types.Result.GetResult<Prisma.$MemberSubscriptionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends MemberSubscriptionCreateManyArgs>(args?: Prisma.SelectSubset<T, MemberSubscriptionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends MemberSubscriptionCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, MemberSubscriptionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MemberSubscriptionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends MemberSubscriptionDeleteArgs>(args: Prisma.SelectSubset<T, MemberSubscriptionDeleteArgs<ExtArgs>>): Prisma.Prisma__MemberSubscriptionClient<runtime.Types.Result.GetResult<Prisma.$MemberSubscriptionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends MemberSubscriptionUpdateArgs>(args: Prisma.SelectSubset<T, MemberSubscriptionUpdateArgs<ExtArgs>>): Prisma.Prisma__MemberSubscriptionClient<runtime.Types.Result.GetResult<Prisma.$MemberSubscriptionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends MemberSubscriptionDeleteManyArgs>(args?: Prisma.SelectSubset<T, MemberSubscriptionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends MemberSubscriptionUpdateManyArgs>(args: Prisma.SelectSubset<T, MemberSubscriptionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends MemberSubscriptionUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, MemberSubscriptionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MemberSubscriptionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends MemberSubscriptionUpsertArgs>(args: Prisma.SelectSubset<T, MemberSubscriptionUpsertArgs<ExtArgs>>): Prisma.Prisma__MemberSubscriptionClient<runtime.Types.Result.GetResult<Prisma.$MemberSubscriptionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends MemberSubscriptionCountArgs>(args?: Prisma.Subset<T, MemberSubscriptionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MemberSubscriptionCountAggregateOutputType> : number>;
    aggregate<T extends MemberSubscriptionAggregateArgs>(args: Prisma.Subset<T, MemberSubscriptionAggregateArgs>): Prisma.PrismaPromise<GetMemberSubscriptionAggregateType<T>>;
    groupBy<T extends MemberSubscriptionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: MemberSubscriptionGroupByArgs['orderBy'];
    } : {
        orderBy?: MemberSubscriptionGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, MemberSubscriptionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMemberSubscriptionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: MemberSubscriptionFieldRefs;
}
export interface Prisma__MemberSubscriptionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    payments<T extends Prisma.MemberSubscription$paymentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MemberSubscription$paymentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    member<T extends Prisma.MemberDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MemberDefaultArgs<ExtArgs>>): Prisma.Prisma__MemberClient<runtime.Types.Result.GetResult<Prisma.$MemberPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    plan<T extends Prisma.MembershipPlanDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MembershipPlanDefaultArgs<ExtArgs>>): Prisma.Prisma__MembershipPlanClient<runtime.Types.Result.GetResult<Prisma.$MembershipPlanPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    branches<T extends Prisma.MemberSubscription$branchesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MemberSubscription$branchesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MemberBranchAccessPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface MemberSubscriptionFieldRefs {
    readonly id: Prisma.FieldRef<"MemberSubscription", 'String'>;
    readonly gymId: Prisma.FieldRef<"MemberSubscription", 'String'>;
    readonly memberId: Prisma.FieldRef<"MemberSubscription", 'String'>;
    readonly planId: Prisma.FieldRef<"MemberSubscription", 'String'>;
    readonly accessType: Prisma.FieldRef<"MemberSubscription", 'BranchAccess'>;
    readonly status: Prisma.FieldRef<"MemberSubscription", 'SubscriptionStatus'>;
    readonly startDate: Prisma.FieldRef<"MemberSubscription", 'DateTime'>;
    readonly endDate: Prisma.FieldRef<"MemberSubscription", 'DateTime'>;
    readonly createdAt: Prisma.FieldRef<"MemberSubscription", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"MemberSubscription", 'DateTime'>;
}
export type MemberSubscriptionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MemberSubscriptionSelect<ExtArgs> | null;
    omit?: Prisma.MemberSubscriptionOmit<ExtArgs> | null;
    include?: Prisma.MemberSubscriptionInclude<ExtArgs> | null;
    where: Prisma.MemberSubscriptionWhereUniqueInput;
};
export type MemberSubscriptionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MemberSubscriptionSelect<ExtArgs> | null;
    omit?: Prisma.MemberSubscriptionOmit<ExtArgs> | null;
    include?: Prisma.MemberSubscriptionInclude<ExtArgs> | null;
    where: Prisma.MemberSubscriptionWhereUniqueInput;
};
export type MemberSubscriptionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MemberSubscriptionSelect<ExtArgs> | null;
    omit?: Prisma.MemberSubscriptionOmit<ExtArgs> | null;
    include?: Prisma.MemberSubscriptionInclude<ExtArgs> | null;
    where?: Prisma.MemberSubscriptionWhereInput;
    orderBy?: Prisma.MemberSubscriptionOrderByWithRelationInput | Prisma.MemberSubscriptionOrderByWithRelationInput[];
    cursor?: Prisma.MemberSubscriptionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MemberSubscriptionScalarFieldEnum | Prisma.MemberSubscriptionScalarFieldEnum[];
};
export type MemberSubscriptionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MemberSubscriptionSelect<ExtArgs> | null;
    omit?: Prisma.MemberSubscriptionOmit<ExtArgs> | null;
    include?: Prisma.MemberSubscriptionInclude<ExtArgs> | null;
    where?: Prisma.MemberSubscriptionWhereInput;
    orderBy?: Prisma.MemberSubscriptionOrderByWithRelationInput | Prisma.MemberSubscriptionOrderByWithRelationInput[];
    cursor?: Prisma.MemberSubscriptionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MemberSubscriptionScalarFieldEnum | Prisma.MemberSubscriptionScalarFieldEnum[];
};
export type MemberSubscriptionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MemberSubscriptionSelect<ExtArgs> | null;
    omit?: Prisma.MemberSubscriptionOmit<ExtArgs> | null;
    include?: Prisma.MemberSubscriptionInclude<ExtArgs> | null;
    where?: Prisma.MemberSubscriptionWhereInput;
    orderBy?: Prisma.MemberSubscriptionOrderByWithRelationInput | Prisma.MemberSubscriptionOrderByWithRelationInput[];
    cursor?: Prisma.MemberSubscriptionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MemberSubscriptionScalarFieldEnum | Prisma.MemberSubscriptionScalarFieldEnum[];
};
export type MemberSubscriptionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MemberSubscriptionSelect<ExtArgs> | null;
    omit?: Prisma.MemberSubscriptionOmit<ExtArgs> | null;
    include?: Prisma.MemberSubscriptionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MemberSubscriptionCreateInput, Prisma.MemberSubscriptionUncheckedCreateInput>;
};
export type MemberSubscriptionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.MemberSubscriptionCreateManyInput | Prisma.MemberSubscriptionCreateManyInput[];
    skipDuplicates?: boolean;
};
export type MemberSubscriptionCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MemberSubscriptionSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.MemberSubscriptionOmit<ExtArgs> | null;
    data: Prisma.MemberSubscriptionCreateManyInput | Prisma.MemberSubscriptionCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.MemberSubscriptionIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type MemberSubscriptionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MemberSubscriptionSelect<ExtArgs> | null;
    omit?: Prisma.MemberSubscriptionOmit<ExtArgs> | null;
    include?: Prisma.MemberSubscriptionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MemberSubscriptionUpdateInput, Prisma.MemberSubscriptionUncheckedUpdateInput>;
    where: Prisma.MemberSubscriptionWhereUniqueInput;
};
export type MemberSubscriptionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.MemberSubscriptionUpdateManyMutationInput, Prisma.MemberSubscriptionUncheckedUpdateManyInput>;
    where?: Prisma.MemberSubscriptionWhereInput;
    limit?: number;
};
export type MemberSubscriptionUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MemberSubscriptionSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.MemberSubscriptionOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MemberSubscriptionUpdateManyMutationInput, Prisma.MemberSubscriptionUncheckedUpdateManyInput>;
    where?: Prisma.MemberSubscriptionWhereInput;
    limit?: number;
    include?: Prisma.MemberSubscriptionIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type MemberSubscriptionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MemberSubscriptionSelect<ExtArgs> | null;
    omit?: Prisma.MemberSubscriptionOmit<ExtArgs> | null;
    include?: Prisma.MemberSubscriptionInclude<ExtArgs> | null;
    where: Prisma.MemberSubscriptionWhereUniqueInput;
    create: Prisma.XOR<Prisma.MemberSubscriptionCreateInput, Prisma.MemberSubscriptionUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.MemberSubscriptionUpdateInput, Prisma.MemberSubscriptionUncheckedUpdateInput>;
};
export type MemberSubscriptionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MemberSubscriptionSelect<ExtArgs> | null;
    omit?: Prisma.MemberSubscriptionOmit<ExtArgs> | null;
    include?: Prisma.MemberSubscriptionInclude<ExtArgs> | null;
    where: Prisma.MemberSubscriptionWhereUniqueInput;
};
export type MemberSubscriptionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MemberSubscriptionWhereInput;
    limit?: number;
};
export type MemberSubscription$paymentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PaymentSelect<ExtArgs> | null;
    omit?: Prisma.PaymentOmit<ExtArgs> | null;
    include?: Prisma.PaymentInclude<ExtArgs> | null;
    where?: Prisma.PaymentWhereInput;
    orderBy?: Prisma.PaymentOrderByWithRelationInput | Prisma.PaymentOrderByWithRelationInput[];
    cursor?: Prisma.PaymentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PaymentScalarFieldEnum | Prisma.PaymentScalarFieldEnum[];
};
export type MemberSubscription$branchesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type MemberSubscriptionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MemberSubscriptionSelect<ExtArgs> | null;
    omit?: Prisma.MemberSubscriptionOmit<ExtArgs> | null;
    include?: Prisma.MemberSubscriptionInclude<ExtArgs> | null;
};
