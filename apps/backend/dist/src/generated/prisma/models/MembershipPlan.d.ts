import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type MembershipPlanModel = runtime.Types.Result.DefaultSelection<Prisma.$MembershipPlanPayload>;
export type AggregateMembershipPlan = {
    _count: MembershipPlanCountAggregateOutputType | null;
    _avg: MembershipPlanAvgAggregateOutputType | null;
    _sum: MembershipPlanSumAggregateOutputType | null;
    _min: MembershipPlanMinAggregateOutputType | null;
    _max: MembershipPlanMaxAggregateOutputType | null;
};
export type MembershipPlanAvgAggregateOutputType = {
    durationDays: number | null;
    price: runtime.Decimal | null;
};
export type MembershipPlanSumAggregateOutputType = {
    durationDays: number | null;
    price: runtime.Decimal | null;
};
export type MembershipPlanMinAggregateOutputType = {
    id: string | null;
    gymId: string | null;
    name: string | null;
    description: string | null;
    accessType: $Enums.BranchAccess | null;
    durationDays: number | null;
    price: runtime.Decimal | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type MembershipPlanMaxAggregateOutputType = {
    id: string | null;
    gymId: string | null;
    name: string | null;
    description: string | null;
    accessType: $Enums.BranchAccess | null;
    durationDays: number | null;
    price: runtime.Decimal | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type MembershipPlanCountAggregateOutputType = {
    id: number;
    gymId: number;
    name: number;
    description: number;
    accessType: number;
    durationDays: number;
    price: number;
    isActive: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type MembershipPlanAvgAggregateInputType = {
    durationDays?: true;
    price?: true;
};
export type MembershipPlanSumAggregateInputType = {
    durationDays?: true;
    price?: true;
};
export type MembershipPlanMinAggregateInputType = {
    id?: true;
    gymId?: true;
    name?: true;
    description?: true;
    accessType?: true;
    durationDays?: true;
    price?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type MembershipPlanMaxAggregateInputType = {
    id?: true;
    gymId?: true;
    name?: true;
    description?: true;
    accessType?: true;
    durationDays?: true;
    price?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type MembershipPlanCountAggregateInputType = {
    id?: true;
    gymId?: true;
    name?: true;
    description?: true;
    accessType?: true;
    durationDays?: true;
    price?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type MembershipPlanAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MembershipPlanWhereInput;
    orderBy?: Prisma.MembershipPlanOrderByWithRelationInput | Prisma.MembershipPlanOrderByWithRelationInput[];
    cursor?: Prisma.MembershipPlanWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | MembershipPlanCountAggregateInputType;
    _avg?: MembershipPlanAvgAggregateInputType;
    _sum?: MembershipPlanSumAggregateInputType;
    _min?: MembershipPlanMinAggregateInputType;
    _max?: MembershipPlanMaxAggregateInputType;
};
export type GetMembershipPlanAggregateType<T extends MembershipPlanAggregateArgs> = {
    [P in keyof T & keyof AggregateMembershipPlan]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateMembershipPlan[P]> : Prisma.GetScalarType<T[P], AggregateMembershipPlan[P]>;
};
export type MembershipPlanGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MembershipPlanWhereInput;
    orderBy?: Prisma.MembershipPlanOrderByWithAggregationInput | Prisma.MembershipPlanOrderByWithAggregationInput[];
    by: Prisma.MembershipPlanScalarFieldEnum[] | Prisma.MembershipPlanScalarFieldEnum;
    having?: Prisma.MembershipPlanScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: MembershipPlanCountAggregateInputType | true;
    _avg?: MembershipPlanAvgAggregateInputType;
    _sum?: MembershipPlanSumAggregateInputType;
    _min?: MembershipPlanMinAggregateInputType;
    _max?: MembershipPlanMaxAggregateInputType;
};
export type MembershipPlanGroupByOutputType = {
    id: string;
    gymId: string;
    name: string;
    description: string | null;
    accessType: $Enums.BranchAccess;
    durationDays: number;
    price: runtime.Decimal;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    _count: MembershipPlanCountAggregateOutputType | null;
    _avg: MembershipPlanAvgAggregateOutputType | null;
    _sum: MembershipPlanSumAggregateOutputType | null;
    _min: MembershipPlanMinAggregateOutputType | null;
    _max: MembershipPlanMaxAggregateOutputType | null;
};
export type GetMembershipPlanGroupByPayload<T extends MembershipPlanGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<MembershipPlanGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof MembershipPlanGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], MembershipPlanGroupByOutputType[P]> : Prisma.GetScalarType<T[P], MembershipPlanGroupByOutputType[P]>;
}>>;
export type MembershipPlanWhereInput = {
    AND?: Prisma.MembershipPlanWhereInput | Prisma.MembershipPlanWhereInput[];
    OR?: Prisma.MembershipPlanWhereInput[];
    NOT?: Prisma.MembershipPlanWhereInput | Prisma.MembershipPlanWhereInput[];
    id?: Prisma.StringFilter<"MembershipPlan"> | string;
    gymId?: Prisma.StringFilter<"MembershipPlan"> | string;
    name?: Prisma.StringFilter<"MembershipPlan"> | string;
    description?: Prisma.StringNullableFilter<"MembershipPlan"> | string | null;
    accessType?: Prisma.EnumBranchAccessFilter<"MembershipPlan"> | $Enums.BranchAccess;
    durationDays?: Prisma.IntFilter<"MembershipPlan"> | number;
    price?: Prisma.DecimalFilter<"MembershipPlan"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFilter<"MembershipPlan"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"MembershipPlan"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"MembershipPlan"> | Date | string;
    gym?: Prisma.XOR<Prisma.GymScalarRelationFilter, Prisma.GymWhereInput>;
    subscriptions?: Prisma.MemberSubscriptionListRelationFilter;
};
export type MembershipPlanOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    gymId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    accessType?: Prisma.SortOrder;
    durationDays?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    gym?: Prisma.GymOrderByWithRelationInput;
    subscriptions?: Prisma.MemberSubscriptionOrderByRelationAggregateInput;
};
export type MembershipPlanWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    id_gymId?: Prisma.MembershipPlanIdGymIdCompoundUniqueInput;
    AND?: Prisma.MembershipPlanWhereInput | Prisma.MembershipPlanWhereInput[];
    OR?: Prisma.MembershipPlanWhereInput[];
    NOT?: Prisma.MembershipPlanWhereInput | Prisma.MembershipPlanWhereInput[];
    gymId?: Prisma.StringFilter<"MembershipPlan"> | string;
    name?: Prisma.StringFilter<"MembershipPlan"> | string;
    description?: Prisma.StringNullableFilter<"MembershipPlan"> | string | null;
    accessType?: Prisma.EnumBranchAccessFilter<"MembershipPlan"> | $Enums.BranchAccess;
    durationDays?: Prisma.IntFilter<"MembershipPlan"> | number;
    price?: Prisma.DecimalFilter<"MembershipPlan"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFilter<"MembershipPlan"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"MembershipPlan"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"MembershipPlan"> | Date | string;
    gym?: Prisma.XOR<Prisma.GymScalarRelationFilter, Prisma.GymWhereInput>;
    subscriptions?: Prisma.MemberSubscriptionListRelationFilter;
}, "id" | "id_gymId">;
export type MembershipPlanOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    gymId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    accessType?: Prisma.SortOrder;
    durationDays?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.MembershipPlanCountOrderByAggregateInput;
    _avg?: Prisma.MembershipPlanAvgOrderByAggregateInput;
    _max?: Prisma.MembershipPlanMaxOrderByAggregateInput;
    _min?: Prisma.MembershipPlanMinOrderByAggregateInput;
    _sum?: Prisma.MembershipPlanSumOrderByAggregateInput;
};
export type MembershipPlanScalarWhereWithAggregatesInput = {
    AND?: Prisma.MembershipPlanScalarWhereWithAggregatesInput | Prisma.MembershipPlanScalarWhereWithAggregatesInput[];
    OR?: Prisma.MembershipPlanScalarWhereWithAggregatesInput[];
    NOT?: Prisma.MembershipPlanScalarWhereWithAggregatesInput | Prisma.MembershipPlanScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"MembershipPlan"> | string;
    gymId?: Prisma.StringWithAggregatesFilter<"MembershipPlan"> | string;
    name?: Prisma.StringWithAggregatesFilter<"MembershipPlan"> | string;
    description?: Prisma.StringNullableWithAggregatesFilter<"MembershipPlan"> | string | null;
    accessType?: Prisma.EnumBranchAccessWithAggregatesFilter<"MembershipPlan"> | $Enums.BranchAccess;
    durationDays?: Prisma.IntWithAggregatesFilter<"MembershipPlan"> | number;
    price?: Prisma.DecimalWithAggregatesFilter<"MembershipPlan"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolWithAggregatesFilter<"MembershipPlan"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"MembershipPlan"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"MembershipPlan"> | Date | string;
};
export type MembershipPlanCreateInput = {
    id?: string;
    name: string;
    description?: string | null;
    accessType: $Enums.BranchAccess;
    durationDays: number;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    gym: Prisma.GymCreateNestedOneWithoutMembershipPlansInput;
    subscriptions?: Prisma.MemberSubscriptionCreateNestedManyWithoutPlanInput;
};
export type MembershipPlanUncheckedCreateInput = {
    id?: string;
    gymId: string;
    name: string;
    description?: string | null;
    accessType: $Enums.BranchAccess;
    durationDays: number;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    subscriptions?: Prisma.MemberSubscriptionUncheckedCreateNestedManyWithoutPlanInput;
};
export type MembershipPlanUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    accessType?: Prisma.EnumBranchAccessFieldUpdateOperationsInput | $Enums.BranchAccess;
    durationDays?: Prisma.IntFieldUpdateOperationsInput | number;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    gym?: Prisma.GymUpdateOneRequiredWithoutMembershipPlansNestedInput;
    subscriptions?: Prisma.MemberSubscriptionUpdateManyWithoutPlanNestedInput;
};
export type MembershipPlanUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    gymId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    accessType?: Prisma.EnumBranchAccessFieldUpdateOperationsInput | $Enums.BranchAccess;
    durationDays?: Prisma.IntFieldUpdateOperationsInput | number;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    subscriptions?: Prisma.MemberSubscriptionUncheckedUpdateManyWithoutPlanNestedInput;
};
export type MembershipPlanCreateManyInput = {
    id?: string;
    gymId: string;
    name: string;
    description?: string | null;
    accessType: $Enums.BranchAccess;
    durationDays: number;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type MembershipPlanUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    accessType?: Prisma.EnumBranchAccessFieldUpdateOperationsInput | $Enums.BranchAccess;
    durationDays?: Prisma.IntFieldUpdateOperationsInput | number;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MembershipPlanUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    gymId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    accessType?: Prisma.EnumBranchAccessFieldUpdateOperationsInput | $Enums.BranchAccess;
    durationDays?: Prisma.IntFieldUpdateOperationsInput | number;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MembershipPlanListRelationFilter = {
    every?: Prisma.MembershipPlanWhereInput;
    some?: Prisma.MembershipPlanWhereInput;
    none?: Prisma.MembershipPlanWhereInput;
};
export type MembershipPlanOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type MembershipPlanIdGymIdCompoundUniqueInput = {
    id: string;
    gymId: string;
};
export type MembershipPlanCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    gymId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    accessType?: Prisma.SortOrder;
    durationDays?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type MembershipPlanAvgOrderByAggregateInput = {
    durationDays?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
};
export type MembershipPlanMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    gymId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    accessType?: Prisma.SortOrder;
    durationDays?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type MembershipPlanMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    gymId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    accessType?: Prisma.SortOrder;
    durationDays?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type MembershipPlanSumOrderByAggregateInput = {
    durationDays?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
};
export type MembershipPlanScalarRelationFilter = {
    is?: Prisma.MembershipPlanWhereInput;
    isNot?: Prisma.MembershipPlanWhereInput;
};
export type MembershipPlanCreateNestedManyWithoutGymInput = {
    create?: Prisma.XOR<Prisma.MembershipPlanCreateWithoutGymInput, Prisma.MembershipPlanUncheckedCreateWithoutGymInput> | Prisma.MembershipPlanCreateWithoutGymInput[] | Prisma.MembershipPlanUncheckedCreateWithoutGymInput[];
    connectOrCreate?: Prisma.MembershipPlanCreateOrConnectWithoutGymInput | Prisma.MembershipPlanCreateOrConnectWithoutGymInput[];
    createMany?: Prisma.MembershipPlanCreateManyGymInputEnvelope;
    connect?: Prisma.MembershipPlanWhereUniqueInput | Prisma.MembershipPlanWhereUniqueInput[];
};
export type MembershipPlanUncheckedCreateNestedManyWithoutGymInput = {
    create?: Prisma.XOR<Prisma.MembershipPlanCreateWithoutGymInput, Prisma.MembershipPlanUncheckedCreateWithoutGymInput> | Prisma.MembershipPlanCreateWithoutGymInput[] | Prisma.MembershipPlanUncheckedCreateWithoutGymInput[];
    connectOrCreate?: Prisma.MembershipPlanCreateOrConnectWithoutGymInput | Prisma.MembershipPlanCreateOrConnectWithoutGymInput[];
    createMany?: Prisma.MembershipPlanCreateManyGymInputEnvelope;
    connect?: Prisma.MembershipPlanWhereUniqueInput | Prisma.MembershipPlanWhereUniqueInput[];
};
export type MembershipPlanUpdateManyWithoutGymNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipPlanCreateWithoutGymInput, Prisma.MembershipPlanUncheckedCreateWithoutGymInput> | Prisma.MembershipPlanCreateWithoutGymInput[] | Prisma.MembershipPlanUncheckedCreateWithoutGymInput[];
    connectOrCreate?: Prisma.MembershipPlanCreateOrConnectWithoutGymInput | Prisma.MembershipPlanCreateOrConnectWithoutGymInput[];
    upsert?: Prisma.MembershipPlanUpsertWithWhereUniqueWithoutGymInput | Prisma.MembershipPlanUpsertWithWhereUniqueWithoutGymInput[];
    createMany?: Prisma.MembershipPlanCreateManyGymInputEnvelope;
    set?: Prisma.MembershipPlanWhereUniqueInput | Prisma.MembershipPlanWhereUniqueInput[];
    disconnect?: Prisma.MembershipPlanWhereUniqueInput | Prisma.MembershipPlanWhereUniqueInput[];
    delete?: Prisma.MembershipPlanWhereUniqueInput | Prisma.MembershipPlanWhereUniqueInput[];
    connect?: Prisma.MembershipPlanWhereUniqueInput | Prisma.MembershipPlanWhereUniqueInput[];
    update?: Prisma.MembershipPlanUpdateWithWhereUniqueWithoutGymInput | Prisma.MembershipPlanUpdateWithWhereUniqueWithoutGymInput[];
    updateMany?: Prisma.MembershipPlanUpdateManyWithWhereWithoutGymInput | Prisma.MembershipPlanUpdateManyWithWhereWithoutGymInput[];
    deleteMany?: Prisma.MembershipPlanScalarWhereInput | Prisma.MembershipPlanScalarWhereInput[];
};
export type MembershipPlanUncheckedUpdateManyWithoutGymNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipPlanCreateWithoutGymInput, Prisma.MembershipPlanUncheckedCreateWithoutGymInput> | Prisma.MembershipPlanCreateWithoutGymInput[] | Prisma.MembershipPlanUncheckedCreateWithoutGymInput[];
    connectOrCreate?: Prisma.MembershipPlanCreateOrConnectWithoutGymInput | Prisma.MembershipPlanCreateOrConnectWithoutGymInput[];
    upsert?: Prisma.MembershipPlanUpsertWithWhereUniqueWithoutGymInput | Prisma.MembershipPlanUpsertWithWhereUniqueWithoutGymInput[];
    createMany?: Prisma.MembershipPlanCreateManyGymInputEnvelope;
    set?: Prisma.MembershipPlanWhereUniqueInput | Prisma.MembershipPlanWhereUniqueInput[];
    disconnect?: Prisma.MembershipPlanWhereUniqueInput | Prisma.MembershipPlanWhereUniqueInput[];
    delete?: Prisma.MembershipPlanWhereUniqueInput | Prisma.MembershipPlanWhereUniqueInput[];
    connect?: Prisma.MembershipPlanWhereUniqueInput | Prisma.MembershipPlanWhereUniqueInput[];
    update?: Prisma.MembershipPlanUpdateWithWhereUniqueWithoutGymInput | Prisma.MembershipPlanUpdateWithWhereUniqueWithoutGymInput[];
    updateMany?: Prisma.MembershipPlanUpdateManyWithWhereWithoutGymInput | Prisma.MembershipPlanUpdateManyWithWhereWithoutGymInput[];
    deleteMany?: Prisma.MembershipPlanScalarWhereInput | Prisma.MembershipPlanScalarWhereInput[];
};
export type EnumBranchAccessFieldUpdateOperationsInput = {
    set?: $Enums.BranchAccess;
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type DecimalFieldUpdateOperationsInput = {
    set?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    increment?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    decrement?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    multiply?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    divide?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type BoolFieldUpdateOperationsInput = {
    set?: boolean;
};
export type MembershipPlanCreateNestedOneWithoutSubscriptionsInput = {
    create?: Prisma.XOR<Prisma.MembershipPlanCreateWithoutSubscriptionsInput, Prisma.MembershipPlanUncheckedCreateWithoutSubscriptionsInput>;
    connectOrCreate?: Prisma.MembershipPlanCreateOrConnectWithoutSubscriptionsInput;
    connect?: Prisma.MembershipPlanWhereUniqueInput;
};
export type MembershipPlanUpdateOneRequiredWithoutSubscriptionsNestedInput = {
    create?: Prisma.XOR<Prisma.MembershipPlanCreateWithoutSubscriptionsInput, Prisma.MembershipPlanUncheckedCreateWithoutSubscriptionsInput>;
    connectOrCreate?: Prisma.MembershipPlanCreateOrConnectWithoutSubscriptionsInput;
    upsert?: Prisma.MembershipPlanUpsertWithoutSubscriptionsInput;
    connect?: Prisma.MembershipPlanWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.MembershipPlanUpdateToOneWithWhereWithoutSubscriptionsInput, Prisma.MembershipPlanUpdateWithoutSubscriptionsInput>, Prisma.MembershipPlanUncheckedUpdateWithoutSubscriptionsInput>;
};
export type MembershipPlanCreateWithoutGymInput = {
    id?: string;
    name: string;
    description?: string | null;
    accessType: $Enums.BranchAccess;
    durationDays: number;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    subscriptions?: Prisma.MemberSubscriptionCreateNestedManyWithoutPlanInput;
};
export type MembershipPlanUncheckedCreateWithoutGymInput = {
    id?: string;
    name: string;
    description?: string | null;
    accessType: $Enums.BranchAccess;
    durationDays: number;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    subscriptions?: Prisma.MemberSubscriptionUncheckedCreateNestedManyWithoutPlanInput;
};
export type MembershipPlanCreateOrConnectWithoutGymInput = {
    where: Prisma.MembershipPlanWhereUniqueInput;
    create: Prisma.XOR<Prisma.MembershipPlanCreateWithoutGymInput, Prisma.MembershipPlanUncheckedCreateWithoutGymInput>;
};
export type MembershipPlanCreateManyGymInputEnvelope = {
    data: Prisma.MembershipPlanCreateManyGymInput | Prisma.MembershipPlanCreateManyGymInput[];
    skipDuplicates?: boolean;
};
export type MembershipPlanUpsertWithWhereUniqueWithoutGymInput = {
    where: Prisma.MembershipPlanWhereUniqueInput;
    update: Prisma.XOR<Prisma.MembershipPlanUpdateWithoutGymInput, Prisma.MembershipPlanUncheckedUpdateWithoutGymInput>;
    create: Prisma.XOR<Prisma.MembershipPlanCreateWithoutGymInput, Prisma.MembershipPlanUncheckedCreateWithoutGymInput>;
};
export type MembershipPlanUpdateWithWhereUniqueWithoutGymInput = {
    where: Prisma.MembershipPlanWhereUniqueInput;
    data: Prisma.XOR<Prisma.MembershipPlanUpdateWithoutGymInput, Prisma.MembershipPlanUncheckedUpdateWithoutGymInput>;
};
export type MembershipPlanUpdateManyWithWhereWithoutGymInput = {
    where: Prisma.MembershipPlanScalarWhereInput;
    data: Prisma.XOR<Prisma.MembershipPlanUpdateManyMutationInput, Prisma.MembershipPlanUncheckedUpdateManyWithoutGymInput>;
};
export type MembershipPlanScalarWhereInput = {
    AND?: Prisma.MembershipPlanScalarWhereInput | Prisma.MembershipPlanScalarWhereInput[];
    OR?: Prisma.MembershipPlanScalarWhereInput[];
    NOT?: Prisma.MembershipPlanScalarWhereInput | Prisma.MembershipPlanScalarWhereInput[];
    id?: Prisma.StringFilter<"MembershipPlan"> | string;
    gymId?: Prisma.StringFilter<"MembershipPlan"> | string;
    name?: Prisma.StringFilter<"MembershipPlan"> | string;
    description?: Prisma.StringNullableFilter<"MembershipPlan"> | string | null;
    accessType?: Prisma.EnumBranchAccessFilter<"MembershipPlan"> | $Enums.BranchAccess;
    durationDays?: Prisma.IntFilter<"MembershipPlan"> | number;
    price?: Prisma.DecimalFilter<"MembershipPlan"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFilter<"MembershipPlan"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"MembershipPlan"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"MembershipPlan"> | Date | string;
};
export type MembershipPlanCreateWithoutSubscriptionsInput = {
    id?: string;
    name: string;
    description?: string | null;
    accessType: $Enums.BranchAccess;
    durationDays: number;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    gym: Prisma.GymCreateNestedOneWithoutMembershipPlansInput;
};
export type MembershipPlanUncheckedCreateWithoutSubscriptionsInput = {
    id?: string;
    gymId: string;
    name: string;
    description?: string | null;
    accessType: $Enums.BranchAccess;
    durationDays: number;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type MembershipPlanCreateOrConnectWithoutSubscriptionsInput = {
    where: Prisma.MembershipPlanWhereUniqueInput;
    create: Prisma.XOR<Prisma.MembershipPlanCreateWithoutSubscriptionsInput, Prisma.MembershipPlanUncheckedCreateWithoutSubscriptionsInput>;
};
export type MembershipPlanUpsertWithoutSubscriptionsInput = {
    update: Prisma.XOR<Prisma.MembershipPlanUpdateWithoutSubscriptionsInput, Prisma.MembershipPlanUncheckedUpdateWithoutSubscriptionsInput>;
    create: Prisma.XOR<Prisma.MembershipPlanCreateWithoutSubscriptionsInput, Prisma.MembershipPlanUncheckedCreateWithoutSubscriptionsInput>;
    where?: Prisma.MembershipPlanWhereInput;
};
export type MembershipPlanUpdateToOneWithWhereWithoutSubscriptionsInput = {
    where?: Prisma.MembershipPlanWhereInput;
    data: Prisma.XOR<Prisma.MembershipPlanUpdateWithoutSubscriptionsInput, Prisma.MembershipPlanUncheckedUpdateWithoutSubscriptionsInput>;
};
export type MembershipPlanUpdateWithoutSubscriptionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    accessType?: Prisma.EnumBranchAccessFieldUpdateOperationsInput | $Enums.BranchAccess;
    durationDays?: Prisma.IntFieldUpdateOperationsInput | number;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    gym?: Prisma.GymUpdateOneRequiredWithoutMembershipPlansNestedInput;
};
export type MembershipPlanUncheckedUpdateWithoutSubscriptionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    gymId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    accessType?: Prisma.EnumBranchAccessFieldUpdateOperationsInput | $Enums.BranchAccess;
    durationDays?: Prisma.IntFieldUpdateOperationsInput | number;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MembershipPlanCreateManyGymInput = {
    id?: string;
    name: string;
    description?: string | null;
    accessType: $Enums.BranchAccess;
    durationDays: number;
    price: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type MembershipPlanUpdateWithoutGymInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    accessType?: Prisma.EnumBranchAccessFieldUpdateOperationsInput | $Enums.BranchAccess;
    durationDays?: Prisma.IntFieldUpdateOperationsInput | number;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    subscriptions?: Prisma.MemberSubscriptionUpdateManyWithoutPlanNestedInput;
};
export type MembershipPlanUncheckedUpdateWithoutGymInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    accessType?: Prisma.EnumBranchAccessFieldUpdateOperationsInput | $Enums.BranchAccess;
    durationDays?: Prisma.IntFieldUpdateOperationsInput | number;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    subscriptions?: Prisma.MemberSubscriptionUncheckedUpdateManyWithoutPlanNestedInput;
};
export type MembershipPlanUncheckedUpdateManyWithoutGymInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    accessType?: Prisma.EnumBranchAccessFieldUpdateOperationsInput | $Enums.BranchAccess;
    durationDays?: Prisma.IntFieldUpdateOperationsInput | number;
    price?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type MembershipPlanCountOutputType = {
    subscriptions: number;
};
export type MembershipPlanCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    subscriptions?: boolean | MembershipPlanCountOutputTypeCountSubscriptionsArgs;
};
export type MembershipPlanCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MembershipPlanCountOutputTypeSelect<ExtArgs> | null;
};
export type MembershipPlanCountOutputTypeCountSubscriptionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MemberSubscriptionWhereInput;
};
export type MembershipPlanSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    gymId?: boolean;
    name?: boolean;
    description?: boolean;
    accessType?: boolean;
    durationDays?: boolean;
    price?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    gym?: boolean | Prisma.GymDefaultArgs<ExtArgs>;
    subscriptions?: boolean | Prisma.MembershipPlan$subscriptionsArgs<ExtArgs>;
    _count?: boolean | Prisma.MembershipPlanCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["membershipPlan"]>;
export type MembershipPlanSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    gymId?: boolean;
    name?: boolean;
    description?: boolean;
    accessType?: boolean;
    durationDays?: boolean;
    price?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    gym?: boolean | Prisma.GymDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["membershipPlan"]>;
export type MembershipPlanSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    gymId?: boolean;
    name?: boolean;
    description?: boolean;
    accessType?: boolean;
    durationDays?: boolean;
    price?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    gym?: boolean | Prisma.GymDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["membershipPlan"]>;
export type MembershipPlanSelectScalar = {
    id?: boolean;
    gymId?: boolean;
    name?: boolean;
    description?: boolean;
    accessType?: boolean;
    durationDays?: boolean;
    price?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type MembershipPlanOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "gymId" | "name" | "description" | "accessType" | "durationDays" | "price" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["membershipPlan"]>;
export type MembershipPlanInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    gym?: boolean | Prisma.GymDefaultArgs<ExtArgs>;
    subscriptions?: boolean | Prisma.MembershipPlan$subscriptionsArgs<ExtArgs>;
    _count?: boolean | Prisma.MembershipPlanCountOutputTypeDefaultArgs<ExtArgs>;
};
export type MembershipPlanIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    gym?: boolean | Prisma.GymDefaultArgs<ExtArgs>;
};
export type MembershipPlanIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    gym?: boolean | Prisma.GymDefaultArgs<ExtArgs>;
};
export type $MembershipPlanPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "MembershipPlan";
    objects: {
        gym: Prisma.$GymPayload<ExtArgs>;
        subscriptions: Prisma.$MemberSubscriptionPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        gymId: string;
        name: string;
        description: string | null;
        accessType: $Enums.BranchAccess;
        durationDays: number;
        price: runtime.Decimal;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["membershipPlan"]>;
    composites: {};
};
export type MembershipPlanGetPayload<S extends boolean | null | undefined | MembershipPlanDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MembershipPlanPayload, S>;
export type MembershipPlanCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<MembershipPlanFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MembershipPlanCountAggregateInputType | true;
};
export interface MembershipPlanDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['MembershipPlan'];
        meta: {
            name: 'MembershipPlan';
        };
    };
    findUnique<T extends MembershipPlanFindUniqueArgs>(args: Prisma.SelectSubset<T, MembershipPlanFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MembershipPlanClient<runtime.Types.Result.GetResult<Prisma.$MembershipPlanPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends MembershipPlanFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MembershipPlanFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MembershipPlanClient<runtime.Types.Result.GetResult<Prisma.$MembershipPlanPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends MembershipPlanFindFirstArgs>(args?: Prisma.SelectSubset<T, MembershipPlanFindFirstArgs<ExtArgs>>): Prisma.Prisma__MembershipPlanClient<runtime.Types.Result.GetResult<Prisma.$MembershipPlanPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends MembershipPlanFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MembershipPlanFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MembershipPlanClient<runtime.Types.Result.GetResult<Prisma.$MembershipPlanPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends MembershipPlanFindManyArgs>(args?: Prisma.SelectSubset<T, MembershipPlanFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MembershipPlanPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends MembershipPlanCreateArgs>(args: Prisma.SelectSubset<T, MembershipPlanCreateArgs<ExtArgs>>): Prisma.Prisma__MembershipPlanClient<runtime.Types.Result.GetResult<Prisma.$MembershipPlanPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends MembershipPlanCreateManyArgs>(args?: Prisma.SelectSubset<T, MembershipPlanCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends MembershipPlanCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, MembershipPlanCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MembershipPlanPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends MembershipPlanDeleteArgs>(args: Prisma.SelectSubset<T, MembershipPlanDeleteArgs<ExtArgs>>): Prisma.Prisma__MembershipPlanClient<runtime.Types.Result.GetResult<Prisma.$MembershipPlanPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends MembershipPlanUpdateArgs>(args: Prisma.SelectSubset<T, MembershipPlanUpdateArgs<ExtArgs>>): Prisma.Prisma__MembershipPlanClient<runtime.Types.Result.GetResult<Prisma.$MembershipPlanPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends MembershipPlanDeleteManyArgs>(args?: Prisma.SelectSubset<T, MembershipPlanDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends MembershipPlanUpdateManyArgs>(args: Prisma.SelectSubset<T, MembershipPlanUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends MembershipPlanUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, MembershipPlanUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MembershipPlanPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends MembershipPlanUpsertArgs>(args: Prisma.SelectSubset<T, MembershipPlanUpsertArgs<ExtArgs>>): Prisma.Prisma__MembershipPlanClient<runtime.Types.Result.GetResult<Prisma.$MembershipPlanPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends MembershipPlanCountArgs>(args?: Prisma.Subset<T, MembershipPlanCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], MembershipPlanCountAggregateOutputType> : number>;
    aggregate<T extends MembershipPlanAggregateArgs>(args: Prisma.Subset<T, MembershipPlanAggregateArgs>): Prisma.PrismaPromise<GetMembershipPlanAggregateType<T>>;
    groupBy<T extends MembershipPlanGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: MembershipPlanGroupByArgs['orderBy'];
    } : {
        orderBy?: MembershipPlanGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, MembershipPlanGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMembershipPlanGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: MembershipPlanFieldRefs;
}
export interface Prisma__MembershipPlanClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    gym<T extends Prisma.GymDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.GymDefaultArgs<ExtArgs>>): Prisma.Prisma__GymClient<runtime.Types.Result.GetResult<Prisma.$GymPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    subscriptions<T extends Prisma.MembershipPlan$subscriptionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MembershipPlan$subscriptionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MemberSubscriptionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface MembershipPlanFieldRefs {
    readonly id: Prisma.FieldRef<"MembershipPlan", 'String'>;
    readonly gymId: Prisma.FieldRef<"MembershipPlan", 'String'>;
    readonly name: Prisma.FieldRef<"MembershipPlan", 'String'>;
    readonly description: Prisma.FieldRef<"MembershipPlan", 'String'>;
    readonly accessType: Prisma.FieldRef<"MembershipPlan", 'BranchAccess'>;
    readonly durationDays: Prisma.FieldRef<"MembershipPlan", 'Int'>;
    readonly price: Prisma.FieldRef<"MembershipPlan", 'Decimal'>;
    readonly isActive: Prisma.FieldRef<"MembershipPlan", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"MembershipPlan", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"MembershipPlan", 'DateTime'>;
}
export type MembershipPlanFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MembershipPlanSelect<ExtArgs> | null;
    omit?: Prisma.MembershipPlanOmit<ExtArgs> | null;
    include?: Prisma.MembershipPlanInclude<ExtArgs> | null;
    where: Prisma.MembershipPlanWhereUniqueInput;
};
export type MembershipPlanFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MembershipPlanSelect<ExtArgs> | null;
    omit?: Prisma.MembershipPlanOmit<ExtArgs> | null;
    include?: Prisma.MembershipPlanInclude<ExtArgs> | null;
    where: Prisma.MembershipPlanWhereUniqueInput;
};
export type MembershipPlanFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type MembershipPlanFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type MembershipPlanFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type MembershipPlanCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MembershipPlanSelect<ExtArgs> | null;
    omit?: Prisma.MembershipPlanOmit<ExtArgs> | null;
    include?: Prisma.MembershipPlanInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MembershipPlanCreateInput, Prisma.MembershipPlanUncheckedCreateInput>;
};
export type MembershipPlanCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.MembershipPlanCreateManyInput | Prisma.MembershipPlanCreateManyInput[];
    skipDuplicates?: boolean;
};
export type MembershipPlanCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MembershipPlanSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.MembershipPlanOmit<ExtArgs> | null;
    data: Prisma.MembershipPlanCreateManyInput | Prisma.MembershipPlanCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.MembershipPlanIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type MembershipPlanUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MembershipPlanSelect<ExtArgs> | null;
    omit?: Prisma.MembershipPlanOmit<ExtArgs> | null;
    include?: Prisma.MembershipPlanInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MembershipPlanUpdateInput, Prisma.MembershipPlanUncheckedUpdateInput>;
    where: Prisma.MembershipPlanWhereUniqueInput;
};
export type MembershipPlanUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.MembershipPlanUpdateManyMutationInput, Prisma.MembershipPlanUncheckedUpdateManyInput>;
    where?: Prisma.MembershipPlanWhereInput;
    limit?: number;
};
export type MembershipPlanUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MembershipPlanSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.MembershipPlanOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.MembershipPlanUpdateManyMutationInput, Prisma.MembershipPlanUncheckedUpdateManyInput>;
    where?: Prisma.MembershipPlanWhereInput;
    limit?: number;
    include?: Prisma.MembershipPlanIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type MembershipPlanUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MembershipPlanSelect<ExtArgs> | null;
    omit?: Prisma.MembershipPlanOmit<ExtArgs> | null;
    include?: Prisma.MembershipPlanInclude<ExtArgs> | null;
    where: Prisma.MembershipPlanWhereUniqueInput;
    create: Prisma.XOR<Prisma.MembershipPlanCreateInput, Prisma.MembershipPlanUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.MembershipPlanUpdateInput, Prisma.MembershipPlanUncheckedUpdateInput>;
};
export type MembershipPlanDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MembershipPlanSelect<ExtArgs> | null;
    omit?: Prisma.MembershipPlanOmit<ExtArgs> | null;
    include?: Prisma.MembershipPlanInclude<ExtArgs> | null;
    where: Prisma.MembershipPlanWhereUniqueInput;
};
export type MembershipPlanDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MembershipPlanWhereInput;
    limit?: number;
};
export type MembershipPlan$subscriptionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type MembershipPlanDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.MembershipPlanSelect<ExtArgs> | null;
    omit?: Prisma.MembershipPlanOmit<ExtArgs> | null;
    include?: Prisma.MembershipPlanInclude<ExtArgs> | null;
};
