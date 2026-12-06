import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type GymMembershipModel = runtime.Types.Result.DefaultSelection<Prisma.$GymMembershipPayload>;
export type AggregateGymMembership = {
    _count: GymMembershipCountAggregateOutputType | null;
    _min: GymMembershipMinAggregateOutputType | null;
    _max: GymMembershipMaxAggregateOutputType | null;
};
export type GymMembershipMinAggregateOutputType = {
    id: string | null;
    userId: string | null;
    gymId: string | null;
    role: $Enums.GymRole | null;
    status: $Enums.GymMembershipStatus | null;
    joinedAt: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type GymMembershipMaxAggregateOutputType = {
    id: string | null;
    userId: string | null;
    gymId: string | null;
    role: $Enums.GymRole | null;
    status: $Enums.GymMembershipStatus | null;
    joinedAt: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type GymMembershipCountAggregateOutputType = {
    id: number;
    userId: number;
    gymId: number;
    role: number;
    status: number;
    joinedAt: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type GymMembershipMinAggregateInputType = {
    id?: true;
    userId?: true;
    gymId?: true;
    role?: true;
    status?: true;
    joinedAt?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type GymMembershipMaxAggregateInputType = {
    id?: true;
    userId?: true;
    gymId?: true;
    role?: true;
    status?: true;
    joinedAt?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type GymMembershipCountAggregateInputType = {
    id?: true;
    userId?: true;
    gymId?: true;
    role?: true;
    status?: true;
    joinedAt?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type GymMembershipAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GymMembershipWhereInput;
    orderBy?: Prisma.GymMembershipOrderByWithRelationInput | Prisma.GymMembershipOrderByWithRelationInput[];
    cursor?: Prisma.GymMembershipWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | GymMembershipCountAggregateInputType;
    _min?: GymMembershipMinAggregateInputType;
    _max?: GymMembershipMaxAggregateInputType;
};
export type GetGymMembershipAggregateType<T extends GymMembershipAggregateArgs> = {
    [P in keyof T & keyof AggregateGymMembership]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateGymMembership[P]> : Prisma.GetScalarType<T[P], AggregateGymMembership[P]>;
};
export type GymMembershipGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GymMembershipWhereInput;
    orderBy?: Prisma.GymMembershipOrderByWithAggregationInput | Prisma.GymMembershipOrderByWithAggregationInput[];
    by: Prisma.GymMembershipScalarFieldEnum[] | Prisma.GymMembershipScalarFieldEnum;
    having?: Prisma.GymMembershipScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: GymMembershipCountAggregateInputType | true;
    _min?: GymMembershipMinAggregateInputType;
    _max?: GymMembershipMaxAggregateInputType;
};
export type GymMembershipGroupByOutputType = {
    id: string;
    userId: string;
    gymId: string;
    role: $Enums.GymRole;
    status: $Enums.GymMembershipStatus;
    joinedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
    _count: GymMembershipCountAggregateOutputType | null;
    _min: GymMembershipMinAggregateOutputType | null;
    _max: GymMembershipMaxAggregateOutputType | null;
};
export type GetGymMembershipGroupByPayload<T extends GymMembershipGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<GymMembershipGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof GymMembershipGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], GymMembershipGroupByOutputType[P]> : Prisma.GetScalarType<T[P], GymMembershipGroupByOutputType[P]>;
}>>;
export type GymMembershipWhereInput = {
    AND?: Prisma.GymMembershipWhereInput | Prisma.GymMembershipWhereInput[];
    OR?: Prisma.GymMembershipWhereInput[];
    NOT?: Prisma.GymMembershipWhereInput | Prisma.GymMembershipWhereInput[];
    id?: Prisma.StringFilter<"GymMembership"> | string;
    userId?: Prisma.StringFilter<"GymMembership"> | string;
    gymId?: Prisma.StringFilter<"GymMembership"> | string;
    role?: Prisma.EnumGymRoleFilter<"GymMembership"> | $Enums.GymRole;
    status?: Prisma.EnumGymMembershipStatusFilter<"GymMembership"> | $Enums.GymMembershipStatus;
    joinedAt?: Prisma.DateTimeNullableFilter<"GymMembership"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"GymMembership"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"GymMembership"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    gym?: Prisma.XOR<Prisma.GymScalarRelationFilter, Prisma.GymWhereInput>;
    staffBranchAccess?: Prisma.StaffBranchAccessListRelationFilter;
    paymentsReceived?: Prisma.PaymentListRelationFilter;
};
export type GymMembershipOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    gymId?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    joinedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
    gym?: Prisma.GymOrderByWithRelationInput;
    staffBranchAccess?: Prisma.StaffBranchAccessOrderByRelationAggregateInput;
    paymentsReceived?: Prisma.PaymentOrderByRelationAggregateInput;
};
export type GymMembershipWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    userId_gymId?: Prisma.GymMembershipUserIdGymIdCompoundUniqueInput;
    id_gymId?: Prisma.GymMembershipIdGymIdCompoundUniqueInput;
    AND?: Prisma.GymMembershipWhereInput | Prisma.GymMembershipWhereInput[];
    OR?: Prisma.GymMembershipWhereInput[];
    NOT?: Prisma.GymMembershipWhereInput | Prisma.GymMembershipWhereInput[];
    userId?: Prisma.StringFilter<"GymMembership"> | string;
    gymId?: Prisma.StringFilter<"GymMembership"> | string;
    role?: Prisma.EnumGymRoleFilter<"GymMembership"> | $Enums.GymRole;
    status?: Prisma.EnumGymMembershipStatusFilter<"GymMembership"> | $Enums.GymMembershipStatus;
    joinedAt?: Prisma.DateTimeNullableFilter<"GymMembership"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"GymMembership"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"GymMembership"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    gym?: Prisma.XOR<Prisma.GymScalarRelationFilter, Prisma.GymWhereInput>;
    staffBranchAccess?: Prisma.StaffBranchAccessListRelationFilter;
    paymentsReceived?: Prisma.PaymentListRelationFilter;
}, "id" | "userId_gymId" | "id_gymId">;
export type GymMembershipOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    gymId?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    joinedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.GymMembershipCountOrderByAggregateInput;
    _max?: Prisma.GymMembershipMaxOrderByAggregateInput;
    _min?: Prisma.GymMembershipMinOrderByAggregateInput;
};
export type GymMembershipScalarWhereWithAggregatesInput = {
    AND?: Prisma.GymMembershipScalarWhereWithAggregatesInput | Prisma.GymMembershipScalarWhereWithAggregatesInput[];
    OR?: Prisma.GymMembershipScalarWhereWithAggregatesInput[];
    NOT?: Prisma.GymMembershipScalarWhereWithAggregatesInput | Prisma.GymMembershipScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"GymMembership"> | string;
    userId?: Prisma.StringWithAggregatesFilter<"GymMembership"> | string;
    gymId?: Prisma.StringWithAggregatesFilter<"GymMembership"> | string;
    role?: Prisma.EnumGymRoleWithAggregatesFilter<"GymMembership"> | $Enums.GymRole;
    status?: Prisma.EnumGymMembershipStatusWithAggregatesFilter<"GymMembership"> | $Enums.GymMembershipStatus;
    joinedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"GymMembership"> | Date | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"GymMembership"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"GymMembership"> | Date | string;
};
export type GymMembershipCreateInput = {
    id?: string;
    role: $Enums.GymRole;
    status?: $Enums.GymMembershipStatus;
    joinedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutGymMembershipsInput;
    gym: Prisma.GymCreateNestedOneWithoutMembershipsInput;
    staffBranchAccess?: Prisma.StaffBranchAccessCreateNestedManyWithoutMembershipInput;
    paymentsReceived?: Prisma.PaymentCreateNestedManyWithoutReceivedByInput;
};
export type GymMembershipUncheckedCreateInput = {
    id?: string;
    userId: string;
    gymId: string;
    role: $Enums.GymRole;
    status?: $Enums.GymMembershipStatus;
    joinedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    staffBranchAccess?: Prisma.StaffBranchAccessUncheckedCreateNestedManyWithoutMembershipInput;
    paymentsReceived?: Prisma.PaymentUncheckedCreateNestedManyWithoutReceivedByInput;
};
export type GymMembershipUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumGymRoleFieldUpdateOperationsInput | $Enums.GymRole;
    status?: Prisma.EnumGymMembershipStatusFieldUpdateOperationsInput | $Enums.GymMembershipStatus;
    joinedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutGymMembershipsNestedInput;
    gym?: Prisma.GymUpdateOneRequiredWithoutMembershipsNestedInput;
    staffBranchAccess?: Prisma.StaffBranchAccessUpdateManyWithoutMembershipNestedInput;
    paymentsReceived?: Prisma.PaymentUpdateManyWithoutReceivedByNestedInput;
};
export type GymMembershipUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    gymId?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumGymRoleFieldUpdateOperationsInput | $Enums.GymRole;
    status?: Prisma.EnumGymMembershipStatusFieldUpdateOperationsInput | $Enums.GymMembershipStatus;
    joinedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    staffBranchAccess?: Prisma.StaffBranchAccessUncheckedUpdateManyWithoutMembershipNestedInput;
    paymentsReceived?: Prisma.PaymentUncheckedUpdateManyWithoutReceivedByNestedInput;
};
export type GymMembershipCreateManyInput = {
    id?: string;
    userId: string;
    gymId: string;
    role: $Enums.GymRole;
    status?: $Enums.GymMembershipStatus;
    joinedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type GymMembershipUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumGymRoleFieldUpdateOperationsInput | $Enums.GymRole;
    status?: Prisma.EnumGymMembershipStatusFieldUpdateOperationsInput | $Enums.GymMembershipStatus;
    joinedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type GymMembershipUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    gymId?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumGymRoleFieldUpdateOperationsInput | $Enums.GymRole;
    status?: Prisma.EnumGymMembershipStatusFieldUpdateOperationsInput | $Enums.GymMembershipStatus;
    joinedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type GymMembershipListRelationFilter = {
    every?: Prisma.GymMembershipWhereInput;
    some?: Prisma.GymMembershipWhereInput;
    none?: Prisma.GymMembershipWhereInput;
};
export type GymMembershipOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type GymMembershipUserIdGymIdCompoundUniqueInput = {
    userId: string;
    gymId: string;
};
export type GymMembershipIdGymIdCompoundUniqueInput = {
    id: string;
    gymId: string;
};
export type GymMembershipCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    gymId?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    joinedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type GymMembershipMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    gymId?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    joinedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type GymMembershipMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    gymId?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    joinedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type GymMembershipScalarRelationFilter = {
    is?: Prisma.GymMembershipWhereInput;
    isNot?: Prisma.GymMembershipWhereInput;
};
export type GymMembershipCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.GymMembershipCreateWithoutUserInput, Prisma.GymMembershipUncheckedCreateWithoutUserInput> | Prisma.GymMembershipCreateWithoutUserInput[] | Prisma.GymMembershipUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.GymMembershipCreateOrConnectWithoutUserInput | Prisma.GymMembershipCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.GymMembershipCreateManyUserInputEnvelope;
    connect?: Prisma.GymMembershipWhereUniqueInput | Prisma.GymMembershipWhereUniqueInput[];
};
export type GymMembershipUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.GymMembershipCreateWithoutUserInput, Prisma.GymMembershipUncheckedCreateWithoutUserInput> | Prisma.GymMembershipCreateWithoutUserInput[] | Prisma.GymMembershipUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.GymMembershipCreateOrConnectWithoutUserInput | Prisma.GymMembershipCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.GymMembershipCreateManyUserInputEnvelope;
    connect?: Prisma.GymMembershipWhereUniqueInput | Prisma.GymMembershipWhereUniqueInput[];
};
export type GymMembershipUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.GymMembershipCreateWithoutUserInput, Prisma.GymMembershipUncheckedCreateWithoutUserInput> | Prisma.GymMembershipCreateWithoutUserInput[] | Prisma.GymMembershipUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.GymMembershipCreateOrConnectWithoutUserInput | Prisma.GymMembershipCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.GymMembershipUpsertWithWhereUniqueWithoutUserInput | Prisma.GymMembershipUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.GymMembershipCreateManyUserInputEnvelope;
    set?: Prisma.GymMembershipWhereUniqueInput | Prisma.GymMembershipWhereUniqueInput[];
    disconnect?: Prisma.GymMembershipWhereUniqueInput | Prisma.GymMembershipWhereUniqueInput[];
    delete?: Prisma.GymMembershipWhereUniqueInput | Prisma.GymMembershipWhereUniqueInput[];
    connect?: Prisma.GymMembershipWhereUniqueInput | Prisma.GymMembershipWhereUniqueInput[];
    update?: Prisma.GymMembershipUpdateWithWhereUniqueWithoutUserInput | Prisma.GymMembershipUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.GymMembershipUpdateManyWithWhereWithoutUserInput | Prisma.GymMembershipUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.GymMembershipScalarWhereInput | Prisma.GymMembershipScalarWhereInput[];
};
export type GymMembershipUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.GymMembershipCreateWithoutUserInput, Prisma.GymMembershipUncheckedCreateWithoutUserInput> | Prisma.GymMembershipCreateWithoutUserInput[] | Prisma.GymMembershipUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.GymMembershipCreateOrConnectWithoutUserInput | Prisma.GymMembershipCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.GymMembershipUpsertWithWhereUniqueWithoutUserInput | Prisma.GymMembershipUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.GymMembershipCreateManyUserInputEnvelope;
    set?: Prisma.GymMembershipWhereUniqueInput | Prisma.GymMembershipWhereUniqueInput[];
    disconnect?: Prisma.GymMembershipWhereUniqueInput | Prisma.GymMembershipWhereUniqueInput[];
    delete?: Prisma.GymMembershipWhereUniqueInput | Prisma.GymMembershipWhereUniqueInput[];
    connect?: Prisma.GymMembershipWhereUniqueInput | Prisma.GymMembershipWhereUniqueInput[];
    update?: Prisma.GymMembershipUpdateWithWhereUniqueWithoutUserInput | Prisma.GymMembershipUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.GymMembershipUpdateManyWithWhereWithoutUserInput | Prisma.GymMembershipUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.GymMembershipScalarWhereInput | Prisma.GymMembershipScalarWhereInput[];
};
export type GymMembershipCreateNestedManyWithoutGymInput = {
    create?: Prisma.XOR<Prisma.GymMembershipCreateWithoutGymInput, Prisma.GymMembershipUncheckedCreateWithoutGymInput> | Prisma.GymMembershipCreateWithoutGymInput[] | Prisma.GymMembershipUncheckedCreateWithoutGymInput[];
    connectOrCreate?: Prisma.GymMembershipCreateOrConnectWithoutGymInput | Prisma.GymMembershipCreateOrConnectWithoutGymInput[];
    createMany?: Prisma.GymMembershipCreateManyGymInputEnvelope;
    connect?: Prisma.GymMembershipWhereUniqueInput | Prisma.GymMembershipWhereUniqueInput[];
};
export type GymMembershipUncheckedCreateNestedManyWithoutGymInput = {
    create?: Prisma.XOR<Prisma.GymMembershipCreateWithoutGymInput, Prisma.GymMembershipUncheckedCreateWithoutGymInput> | Prisma.GymMembershipCreateWithoutGymInput[] | Prisma.GymMembershipUncheckedCreateWithoutGymInput[];
    connectOrCreate?: Prisma.GymMembershipCreateOrConnectWithoutGymInput | Prisma.GymMembershipCreateOrConnectWithoutGymInput[];
    createMany?: Prisma.GymMembershipCreateManyGymInputEnvelope;
    connect?: Prisma.GymMembershipWhereUniqueInput | Prisma.GymMembershipWhereUniqueInput[];
};
export type GymMembershipUpdateManyWithoutGymNestedInput = {
    create?: Prisma.XOR<Prisma.GymMembershipCreateWithoutGymInput, Prisma.GymMembershipUncheckedCreateWithoutGymInput> | Prisma.GymMembershipCreateWithoutGymInput[] | Prisma.GymMembershipUncheckedCreateWithoutGymInput[];
    connectOrCreate?: Prisma.GymMembershipCreateOrConnectWithoutGymInput | Prisma.GymMembershipCreateOrConnectWithoutGymInput[];
    upsert?: Prisma.GymMembershipUpsertWithWhereUniqueWithoutGymInput | Prisma.GymMembershipUpsertWithWhereUniqueWithoutGymInput[];
    createMany?: Prisma.GymMembershipCreateManyGymInputEnvelope;
    set?: Prisma.GymMembershipWhereUniqueInput | Prisma.GymMembershipWhereUniqueInput[];
    disconnect?: Prisma.GymMembershipWhereUniqueInput | Prisma.GymMembershipWhereUniqueInput[];
    delete?: Prisma.GymMembershipWhereUniqueInput | Prisma.GymMembershipWhereUniqueInput[];
    connect?: Prisma.GymMembershipWhereUniqueInput | Prisma.GymMembershipWhereUniqueInput[];
    update?: Prisma.GymMembershipUpdateWithWhereUniqueWithoutGymInput | Prisma.GymMembershipUpdateWithWhereUniqueWithoutGymInput[];
    updateMany?: Prisma.GymMembershipUpdateManyWithWhereWithoutGymInput | Prisma.GymMembershipUpdateManyWithWhereWithoutGymInput[];
    deleteMany?: Prisma.GymMembershipScalarWhereInput | Prisma.GymMembershipScalarWhereInput[];
};
export type GymMembershipUncheckedUpdateManyWithoutGymNestedInput = {
    create?: Prisma.XOR<Prisma.GymMembershipCreateWithoutGymInput, Prisma.GymMembershipUncheckedCreateWithoutGymInput> | Prisma.GymMembershipCreateWithoutGymInput[] | Prisma.GymMembershipUncheckedCreateWithoutGymInput[];
    connectOrCreate?: Prisma.GymMembershipCreateOrConnectWithoutGymInput | Prisma.GymMembershipCreateOrConnectWithoutGymInput[];
    upsert?: Prisma.GymMembershipUpsertWithWhereUniqueWithoutGymInput | Prisma.GymMembershipUpsertWithWhereUniqueWithoutGymInput[];
    createMany?: Prisma.GymMembershipCreateManyGymInputEnvelope;
    set?: Prisma.GymMembershipWhereUniqueInput | Prisma.GymMembershipWhereUniqueInput[];
    disconnect?: Prisma.GymMembershipWhereUniqueInput | Prisma.GymMembershipWhereUniqueInput[];
    delete?: Prisma.GymMembershipWhereUniqueInput | Prisma.GymMembershipWhereUniqueInput[];
    connect?: Prisma.GymMembershipWhereUniqueInput | Prisma.GymMembershipWhereUniqueInput[];
    update?: Prisma.GymMembershipUpdateWithWhereUniqueWithoutGymInput | Prisma.GymMembershipUpdateWithWhereUniqueWithoutGymInput[];
    updateMany?: Prisma.GymMembershipUpdateManyWithWhereWithoutGymInput | Prisma.GymMembershipUpdateManyWithWhereWithoutGymInput[];
    deleteMany?: Prisma.GymMembershipScalarWhereInput | Prisma.GymMembershipScalarWhereInput[];
};
export type EnumGymRoleFieldUpdateOperationsInput = {
    set?: $Enums.GymRole;
};
export type EnumGymMembershipStatusFieldUpdateOperationsInput = {
    set?: $Enums.GymMembershipStatus;
};
export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null;
};
export type GymMembershipCreateNestedOneWithoutStaffBranchAccessInput = {
    create?: Prisma.XOR<Prisma.GymMembershipCreateWithoutStaffBranchAccessInput, Prisma.GymMembershipUncheckedCreateWithoutStaffBranchAccessInput>;
    connectOrCreate?: Prisma.GymMembershipCreateOrConnectWithoutStaffBranchAccessInput;
    connect?: Prisma.GymMembershipWhereUniqueInput;
};
export type GymMembershipUpdateOneRequiredWithoutStaffBranchAccessNestedInput = {
    create?: Prisma.XOR<Prisma.GymMembershipCreateWithoutStaffBranchAccessInput, Prisma.GymMembershipUncheckedCreateWithoutStaffBranchAccessInput>;
    connectOrCreate?: Prisma.GymMembershipCreateOrConnectWithoutStaffBranchAccessInput;
    upsert?: Prisma.GymMembershipUpsertWithoutStaffBranchAccessInput;
    connect?: Prisma.GymMembershipWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.GymMembershipUpdateToOneWithWhereWithoutStaffBranchAccessInput, Prisma.GymMembershipUpdateWithoutStaffBranchAccessInput>, Prisma.GymMembershipUncheckedUpdateWithoutStaffBranchAccessInput>;
};
export type GymMembershipCreateNestedOneWithoutPaymentsReceivedInput = {
    create?: Prisma.XOR<Prisma.GymMembershipCreateWithoutPaymentsReceivedInput, Prisma.GymMembershipUncheckedCreateWithoutPaymentsReceivedInput>;
    connectOrCreate?: Prisma.GymMembershipCreateOrConnectWithoutPaymentsReceivedInput;
    connect?: Prisma.GymMembershipWhereUniqueInput;
};
export type GymMembershipUpdateOneRequiredWithoutPaymentsReceivedNestedInput = {
    create?: Prisma.XOR<Prisma.GymMembershipCreateWithoutPaymentsReceivedInput, Prisma.GymMembershipUncheckedCreateWithoutPaymentsReceivedInput>;
    connectOrCreate?: Prisma.GymMembershipCreateOrConnectWithoutPaymentsReceivedInput;
    upsert?: Prisma.GymMembershipUpsertWithoutPaymentsReceivedInput;
    connect?: Prisma.GymMembershipWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.GymMembershipUpdateToOneWithWhereWithoutPaymentsReceivedInput, Prisma.GymMembershipUpdateWithoutPaymentsReceivedInput>, Prisma.GymMembershipUncheckedUpdateWithoutPaymentsReceivedInput>;
};
export type GymMembershipCreateWithoutUserInput = {
    id?: string;
    role: $Enums.GymRole;
    status?: $Enums.GymMembershipStatus;
    joinedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    gym: Prisma.GymCreateNestedOneWithoutMembershipsInput;
    staffBranchAccess?: Prisma.StaffBranchAccessCreateNestedManyWithoutMembershipInput;
    paymentsReceived?: Prisma.PaymentCreateNestedManyWithoutReceivedByInput;
};
export type GymMembershipUncheckedCreateWithoutUserInput = {
    id?: string;
    gymId: string;
    role: $Enums.GymRole;
    status?: $Enums.GymMembershipStatus;
    joinedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    staffBranchAccess?: Prisma.StaffBranchAccessUncheckedCreateNestedManyWithoutMembershipInput;
    paymentsReceived?: Prisma.PaymentUncheckedCreateNestedManyWithoutReceivedByInput;
};
export type GymMembershipCreateOrConnectWithoutUserInput = {
    where: Prisma.GymMembershipWhereUniqueInput;
    create: Prisma.XOR<Prisma.GymMembershipCreateWithoutUserInput, Prisma.GymMembershipUncheckedCreateWithoutUserInput>;
};
export type GymMembershipCreateManyUserInputEnvelope = {
    data: Prisma.GymMembershipCreateManyUserInput | Prisma.GymMembershipCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type GymMembershipUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.GymMembershipWhereUniqueInput;
    update: Prisma.XOR<Prisma.GymMembershipUpdateWithoutUserInput, Prisma.GymMembershipUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.GymMembershipCreateWithoutUserInput, Prisma.GymMembershipUncheckedCreateWithoutUserInput>;
};
export type GymMembershipUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.GymMembershipWhereUniqueInput;
    data: Prisma.XOR<Prisma.GymMembershipUpdateWithoutUserInput, Prisma.GymMembershipUncheckedUpdateWithoutUserInput>;
};
export type GymMembershipUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.GymMembershipScalarWhereInput;
    data: Prisma.XOR<Prisma.GymMembershipUpdateManyMutationInput, Prisma.GymMembershipUncheckedUpdateManyWithoutUserInput>;
};
export type GymMembershipScalarWhereInput = {
    AND?: Prisma.GymMembershipScalarWhereInput | Prisma.GymMembershipScalarWhereInput[];
    OR?: Prisma.GymMembershipScalarWhereInput[];
    NOT?: Prisma.GymMembershipScalarWhereInput | Prisma.GymMembershipScalarWhereInput[];
    id?: Prisma.StringFilter<"GymMembership"> | string;
    userId?: Prisma.StringFilter<"GymMembership"> | string;
    gymId?: Prisma.StringFilter<"GymMembership"> | string;
    role?: Prisma.EnumGymRoleFilter<"GymMembership"> | $Enums.GymRole;
    status?: Prisma.EnumGymMembershipStatusFilter<"GymMembership"> | $Enums.GymMembershipStatus;
    joinedAt?: Prisma.DateTimeNullableFilter<"GymMembership"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"GymMembership"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"GymMembership"> | Date | string;
};
export type GymMembershipCreateWithoutGymInput = {
    id?: string;
    role: $Enums.GymRole;
    status?: $Enums.GymMembershipStatus;
    joinedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutGymMembershipsInput;
    staffBranchAccess?: Prisma.StaffBranchAccessCreateNestedManyWithoutMembershipInput;
    paymentsReceived?: Prisma.PaymentCreateNestedManyWithoutReceivedByInput;
};
export type GymMembershipUncheckedCreateWithoutGymInput = {
    id?: string;
    userId: string;
    role: $Enums.GymRole;
    status?: $Enums.GymMembershipStatus;
    joinedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    staffBranchAccess?: Prisma.StaffBranchAccessUncheckedCreateNestedManyWithoutMembershipInput;
    paymentsReceived?: Prisma.PaymentUncheckedCreateNestedManyWithoutReceivedByInput;
};
export type GymMembershipCreateOrConnectWithoutGymInput = {
    where: Prisma.GymMembershipWhereUniqueInput;
    create: Prisma.XOR<Prisma.GymMembershipCreateWithoutGymInput, Prisma.GymMembershipUncheckedCreateWithoutGymInput>;
};
export type GymMembershipCreateManyGymInputEnvelope = {
    data: Prisma.GymMembershipCreateManyGymInput | Prisma.GymMembershipCreateManyGymInput[];
    skipDuplicates?: boolean;
};
export type GymMembershipUpsertWithWhereUniqueWithoutGymInput = {
    where: Prisma.GymMembershipWhereUniqueInput;
    update: Prisma.XOR<Prisma.GymMembershipUpdateWithoutGymInput, Prisma.GymMembershipUncheckedUpdateWithoutGymInput>;
    create: Prisma.XOR<Prisma.GymMembershipCreateWithoutGymInput, Prisma.GymMembershipUncheckedCreateWithoutGymInput>;
};
export type GymMembershipUpdateWithWhereUniqueWithoutGymInput = {
    where: Prisma.GymMembershipWhereUniqueInput;
    data: Prisma.XOR<Prisma.GymMembershipUpdateWithoutGymInput, Prisma.GymMembershipUncheckedUpdateWithoutGymInput>;
};
export type GymMembershipUpdateManyWithWhereWithoutGymInput = {
    where: Prisma.GymMembershipScalarWhereInput;
    data: Prisma.XOR<Prisma.GymMembershipUpdateManyMutationInput, Prisma.GymMembershipUncheckedUpdateManyWithoutGymInput>;
};
export type GymMembershipCreateWithoutStaffBranchAccessInput = {
    id?: string;
    role: $Enums.GymRole;
    status?: $Enums.GymMembershipStatus;
    joinedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutGymMembershipsInput;
    gym: Prisma.GymCreateNestedOneWithoutMembershipsInput;
    paymentsReceived?: Prisma.PaymentCreateNestedManyWithoutReceivedByInput;
};
export type GymMembershipUncheckedCreateWithoutStaffBranchAccessInput = {
    id?: string;
    userId: string;
    gymId: string;
    role: $Enums.GymRole;
    status?: $Enums.GymMembershipStatus;
    joinedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    paymentsReceived?: Prisma.PaymentUncheckedCreateNestedManyWithoutReceivedByInput;
};
export type GymMembershipCreateOrConnectWithoutStaffBranchAccessInput = {
    where: Prisma.GymMembershipWhereUniqueInput;
    create: Prisma.XOR<Prisma.GymMembershipCreateWithoutStaffBranchAccessInput, Prisma.GymMembershipUncheckedCreateWithoutStaffBranchAccessInput>;
};
export type GymMembershipUpsertWithoutStaffBranchAccessInput = {
    update: Prisma.XOR<Prisma.GymMembershipUpdateWithoutStaffBranchAccessInput, Prisma.GymMembershipUncheckedUpdateWithoutStaffBranchAccessInput>;
    create: Prisma.XOR<Prisma.GymMembershipCreateWithoutStaffBranchAccessInput, Prisma.GymMembershipUncheckedCreateWithoutStaffBranchAccessInput>;
    where?: Prisma.GymMembershipWhereInput;
};
export type GymMembershipUpdateToOneWithWhereWithoutStaffBranchAccessInput = {
    where?: Prisma.GymMembershipWhereInput;
    data: Prisma.XOR<Prisma.GymMembershipUpdateWithoutStaffBranchAccessInput, Prisma.GymMembershipUncheckedUpdateWithoutStaffBranchAccessInput>;
};
export type GymMembershipUpdateWithoutStaffBranchAccessInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumGymRoleFieldUpdateOperationsInput | $Enums.GymRole;
    status?: Prisma.EnumGymMembershipStatusFieldUpdateOperationsInput | $Enums.GymMembershipStatus;
    joinedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutGymMembershipsNestedInput;
    gym?: Prisma.GymUpdateOneRequiredWithoutMembershipsNestedInput;
    paymentsReceived?: Prisma.PaymentUpdateManyWithoutReceivedByNestedInput;
};
export type GymMembershipUncheckedUpdateWithoutStaffBranchAccessInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    gymId?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumGymRoleFieldUpdateOperationsInput | $Enums.GymRole;
    status?: Prisma.EnumGymMembershipStatusFieldUpdateOperationsInput | $Enums.GymMembershipStatus;
    joinedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paymentsReceived?: Prisma.PaymentUncheckedUpdateManyWithoutReceivedByNestedInput;
};
export type GymMembershipCreateWithoutPaymentsReceivedInput = {
    id?: string;
    role: $Enums.GymRole;
    status?: $Enums.GymMembershipStatus;
    joinedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutGymMembershipsInput;
    gym: Prisma.GymCreateNestedOneWithoutMembershipsInput;
    staffBranchAccess?: Prisma.StaffBranchAccessCreateNestedManyWithoutMembershipInput;
};
export type GymMembershipUncheckedCreateWithoutPaymentsReceivedInput = {
    id?: string;
    userId: string;
    gymId: string;
    role: $Enums.GymRole;
    status?: $Enums.GymMembershipStatus;
    joinedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    staffBranchAccess?: Prisma.StaffBranchAccessUncheckedCreateNestedManyWithoutMembershipInput;
};
export type GymMembershipCreateOrConnectWithoutPaymentsReceivedInput = {
    where: Prisma.GymMembershipWhereUniqueInput;
    create: Prisma.XOR<Prisma.GymMembershipCreateWithoutPaymentsReceivedInput, Prisma.GymMembershipUncheckedCreateWithoutPaymentsReceivedInput>;
};
export type GymMembershipUpsertWithoutPaymentsReceivedInput = {
    update: Prisma.XOR<Prisma.GymMembershipUpdateWithoutPaymentsReceivedInput, Prisma.GymMembershipUncheckedUpdateWithoutPaymentsReceivedInput>;
    create: Prisma.XOR<Prisma.GymMembershipCreateWithoutPaymentsReceivedInput, Prisma.GymMembershipUncheckedCreateWithoutPaymentsReceivedInput>;
    where?: Prisma.GymMembershipWhereInput;
};
export type GymMembershipUpdateToOneWithWhereWithoutPaymentsReceivedInput = {
    where?: Prisma.GymMembershipWhereInput;
    data: Prisma.XOR<Prisma.GymMembershipUpdateWithoutPaymentsReceivedInput, Prisma.GymMembershipUncheckedUpdateWithoutPaymentsReceivedInput>;
};
export type GymMembershipUpdateWithoutPaymentsReceivedInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumGymRoleFieldUpdateOperationsInput | $Enums.GymRole;
    status?: Prisma.EnumGymMembershipStatusFieldUpdateOperationsInput | $Enums.GymMembershipStatus;
    joinedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutGymMembershipsNestedInput;
    gym?: Prisma.GymUpdateOneRequiredWithoutMembershipsNestedInput;
    staffBranchAccess?: Prisma.StaffBranchAccessUpdateManyWithoutMembershipNestedInput;
};
export type GymMembershipUncheckedUpdateWithoutPaymentsReceivedInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    gymId?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumGymRoleFieldUpdateOperationsInput | $Enums.GymRole;
    status?: Prisma.EnumGymMembershipStatusFieldUpdateOperationsInput | $Enums.GymMembershipStatus;
    joinedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    staffBranchAccess?: Prisma.StaffBranchAccessUncheckedUpdateManyWithoutMembershipNestedInput;
};
export type GymMembershipCreateManyUserInput = {
    id?: string;
    gymId: string;
    role: $Enums.GymRole;
    status?: $Enums.GymMembershipStatus;
    joinedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type GymMembershipUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumGymRoleFieldUpdateOperationsInput | $Enums.GymRole;
    status?: Prisma.EnumGymMembershipStatusFieldUpdateOperationsInput | $Enums.GymMembershipStatus;
    joinedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    gym?: Prisma.GymUpdateOneRequiredWithoutMembershipsNestedInput;
    staffBranchAccess?: Prisma.StaffBranchAccessUpdateManyWithoutMembershipNestedInput;
    paymentsReceived?: Prisma.PaymentUpdateManyWithoutReceivedByNestedInput;
};
export type GymMembershipUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    gymId?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumGymRoleFieldUpdateOperationsInput | $Enums.GymRole;
    status?: Prisma.EnumGymMembershipStatusFieldUpdateOperationsInput | $Enums.GymMembershipStatus;
    joinedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    staffBranchAccess?: Prisma.StaffBranchAccessUncheckedUpdateManyWithoutMembershipNestedInput;
    paymentsReceived?: Prisma.PaymentUncheckedUpdateManyWithoutReceivedByNestedInput;
};
export type GymMembershipUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    gymId?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumGymRoleFieldUpdateOperationsInput | $Enums.GymRole;
    status?: Prisma.EnumGymMembershipStatusFieldUpdateOperationsInput | $Enums.GymMembershipStatus;
    joinedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type GymMembershipCreateManyGymInput = {
    id?: string;
    userId: string;
    role: $Enums.GymRole;
    status?: $Enums.GymMembershipStatus;
    joinedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type GymMembershipUpdateWithoutGymInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumGymRoleFieldUpdateOperationsInput | $Enums.GymRole;
    status?: Prisma.EnumGymMembershipStatusFieldUpdateOperationsInput | $Enums.GymMembershipStatus;
    joinedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutGymMembershipsNestedInput;
    staffBranchAccess?: Prisma.StaffBranchAccessUpdateManyWithoutMembershipNestedInput;
    paymentsReceived?: Prisma.PaymentUpdateManyWithoutReceivedByNestedInput;
};
export type GymMembershipUncheckedUpdateWithoutGymInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumGymRoleFieldUpdateOperationsInput | $Enums.GymRole;
    status?: Prisma.EnumGymMembershipStatusFieldUpdateOperationsInput | $Enums.GymMembershipStatus;
    joinedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    staffBranchAccess?: Prisma.StaffBranchAccessUncheckedUpdateManyWithoutMembershipNestedInput;
    paymentsReceived?: Prisma.PaymentUncheckedUpdateManyWithoutReceivedByNestedInput;
};
export type GymMembershipUncheckedUpdateManyWithoutGymInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumGymRoleFieldUpdateOperationsInput | $Enums.GymRole;
    status?: Prisma.EnumGymMembershipStatusFieldUpdateOperationsInput | $Enums.GymMembershipStatus;
    joinedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type GymMembershipCountOutputType = {
    staffBranchAccess: number;
    paymentsReceived: number;
};
export type GymMembershipCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    staffBranchAccess?: boolean | GymMembershipCountOutputTypeCountStaffBranchAccessArgs;
    paymentsReceived?: boolean | GymMembershipCountOutputTypeCountPaymentsReceivedArgs;
};
export type GymMembershipCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GymMembershipCountOutputTypeSelect<ExtArgs> | null;
};
export type GymMembershipCountOutputTypeCountStaffBranchAccessArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StaffBranchAccessWhereInput;
};
export type GymMembershipCountOutputTypeCountPaymentsReceivedArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PaymentWhereInput;
};
export type GymMembershipSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    gymId?: boolean;
    role?: boolean;
    status?: boolean;
    joinedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    gym?: boolean | Prisma.GymDefaultArgs<ExtArgs>;
    staffBranchAccess?: boolean | Prisma.GymMembership$staffBranchAccessArgs<ExtArgs>;
    paymentsReceived?: boolean | Prisma.GymMembership$paymentsReceivedArgs<ExtArgs>;
    _count?: boolean | Prisma.GymMembershipCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["gymMembership"]>;
export type GymMembershipSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    gymId?: boolean;
    role?: boolean;
    status?: boolean;
    joinedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    gym?: boolean | Prisma.GymDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["gymMembership"]>;
export type GymMembershipSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    gymId?: boolean;
    role?: boolean;
    status?: boolean;
    joinedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    gym?: boolean | Prisma.GymDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["gymMembership"]>;
export type GymMembershipSelectScalar = {
    id?: boolean;
    userId?: boolean;
    gymId?: boolean;
    role?: boolean;
    status?: boolean;
    joinedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type GymMembershipOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "userId" | "gymId" | "role" | "status" | "joinedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["gymMembership"]>;
export type GymMembershipInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    gym?: boolean | Prisma.GymDefaultArgs<ExtArgs>;
    staffBranchAccess?: boolean | Prisma.GymMembership$staffBranchAccessArgs<ExtArgs>;
    paymentsReceived?: boolean | Prisma.GymMembership$paymentsReceivedArgs<ExtArgs>;
    _count?: boolean | Prisma.GymMembershipCountOutputTypeDefaultArgs<ExtArgs>;
};
export type GymMembershipIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    gym?: boolean | Prisma.GymDefaultArgs<ExtArgs>;
};
export type GymMembershipIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    gym?: boolean | Prisma.GymDefaultArgs<ExtArgs>;
};
export type $GymMembershipPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "GymMembership";
    objects: {
        user: Prisma.$UserPayload<ExtArgs>;
        gym: Prisma.$GymPayload<ExtArgs>;
        staffBranchAccess: Prisma.$StaffBranchAccessPayload<ExtArgs>[];
        paymentsReceived: Prisma.$PaymentPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        userId: string;
        gymId: string;
        role: $Enums.GymRole;
        status: $Enums.GymMembershipStatus;
        joinedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["gymMembership"]>;
    composites: {};
};
export type GymMembershipGetPayload<S extends boolean | null | undefined | GymMembershipDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$GymMembershipPayload, S>;
export type GymMembershipCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<GymMembershipFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: GymMembershipCountAggregateInputType | true;
};
export interface GymMembershipDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['GymMembership'];
        meta: {
            name: 'GymMembership';
        };
    };
    findUnique<T extends GymMembershipFindUniqueArgs>(args: Prisma.SelectSubset<T, GymMembershipFindUniqueArgs<ExtArgs>>): Prisma.Prisma__GymMembershipClient<runtime.Types.Result.GetResult<Prisma.$GymMembershipPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends GymMembershipFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, GymMembershipFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__GymMembershipClient<runtime.Types.Result.GetResult<Prisma.$GymMembershipPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends GymMembershipFindFirstArgs>(args?: Prisma.SelectSubset<T, GymMembershipFindFirstArgs<ExtArgs>>): Prisma.Prisma__GymMembershipClient<runtime.Types.Result.GetResult<Prisma.$GymMembershipPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends GymMembershipFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, GymMembershipFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__GymMembershipClient<runtime.Types.Result.GetResult<Prisma.$GymMembershipPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends GymMembershipFindManyArgs>(args?: Prisma.SelectSubset<T, GymMembershipFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GymMembershipPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends GymMembershipCreateArgs>(args: Prisma.SelectSubset<T, GymMembershipCreateArgs<ExtArgs>>): Prisma.Prisma__GymMembershipClient<runtime.Types.Result.GetResult<Prisma.$GymMembershipPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends GymMembershipCreateManyArgs>(args?: Prisma.SelectSubset<T, GymMembershipCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends GymMembershipCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, GymMembershipCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GymMembershipPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends GymMembershipDeleteArgs>(args: Prisma.SelectSubset<T, GymMembershipDeleteArgs<ExtArgs>>): Prisma.Prisma__GymMembershipClient<runtime.Types.Result.GetResult<Prisma.$GymMembershipPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends GymMembershipUpdateArgs>(args: Prisma.SelectSubset<T, GymMembershipUpdateArgs<ExtArgs>>): Prisma.Prisma__GymMembershipClient<runtime.Types.Result.GetResult<Prisma.$GymMembershipPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends GymMembershipDeleteManyArgs>(args?: Prisma.SelectSubset<T, GymMembershipDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends GymMembershipUpdateManyArgs>(args: Prisma.SelectSubset<T, GymMembershipUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends GymMembershipUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, GymMembershipUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$GymMembershipPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends GymMembershipUpsertArgs>(args: Prisma.SelectSubset<T, GymMembershipUpsertArgs<ExtArgs>>): Prisma.Prisma__GymMembershipClient<runtime.Types.Result.GetResult<Prisma.$GymMembershipPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends GymMembershipCountArgs>(args?: Prisma.Subset<T, GymMembershipCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], GymMembershipCountAggregateOutputType> : number>;
    aggregate<T extends GymMembershipAggregateArgs>(args: Prisma.Subset<T, GymMembershipAggregateArgs>): Prisma.PrismaPromise<GetGymMembershipAggregateType<T>>;
    groupBy<T extends GymMembershipGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: GymMembershipGroupByArgs['orderBy'];
    } : {
        orderBy?: GymMembershipGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, GymMembershipGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGymMembershipGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: GymMembershipFieldRefs;
}
export interface Prisma__GymMembershipClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    gym<T extends Prisma.GymDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.GymDefaultArgs<ExtArgs>>): Prisma.Prisma__GymClient<runtime.Types.Result.GetResult<Prisma.$GymPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    staffBranchAccess<T extends Prisma.GymMembership$staffBranchAccessArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.GymMembership$staffBranchAccessArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StaffBranchAccessPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    paymentsReceived<T extends Prisma.GymMembership$paymentsReceivedArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.GymMembership$paymentsReceivedArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface GymMembershipFieldRefs {
    readonly id: Prisma.FieldRef<"GymMembership", 'String'>;
    readonly userId: Prisma.FieldRef<"GymMembership", 'String'>;
    readonly gymId: Prisma.FieldRef<"GymMembership", 'String'>;
    readonly role: Prisma.FieldRef<"GymMembership", 'GymRole'>;
    readonly status: Prisma.FieldRef<"GymMembership", 'GymMembershipStatus'>;
    readonly joinedAt: Prisma.FieldRef<"GymMembership", 'DateTime'>;
    readonly createdAt: Prisma.FieldRef<"GymMembership", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"GymMembership", 'DateTime'>;
}
export type GymMembershipFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GymMembershipSelect<ExtArgs> | null;
    omit?: Prisma.GymMembershipOmit<ExtArgs> | null;
    include?: Prisma.GymMembershipInclude<ExtArgs> | null;
    where: Prisma.GymMembershipWhereUniqueInput;
};
export type GymMembershipFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GymMembershipSelect<ExtArgs> | null;
    omit?: Prisma.GymMembershipOmit<ExtArgs> | null;
    include?: Prisma.GymMembershipInclude<ExtArgs> | null;
    where: Prisma.GymMembershipWhereUniqueInput;
};
export type GymMembershipFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type GymMembershipFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type GymMembershipFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type GymMembershipCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GymMembershipSelect<ExtArgs> | null;
    omit?: Prisma.GymMembershipOmit<ExtArgs> | null;
    include?: Prisma.GymMembershipInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.GymMembershipCreateInput, Prisma.GymMembershipUncheckedCreateInput>;
};
export type GymMembershipCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.GymMembershipCreateManyInput | Prisma.GymMembershipCreateManyInput[];
    skipDuplicates?: boolean;
};
export type GymMembershipCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GymMembershipSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.GymMembershipOmit<ExtArgs> | null;
    data: Prisma.GymMembershipCreateManyInput | Prisma.GymMembershipCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.GymMembershipIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type GymMembershipUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GymMembershipSelect<ExtArgs> | null;
    omit?: Prisma.GymMembershipOmit<ExtArgs> | null;
    include?: Prisma.GymMembershipInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.GymMembershipUpdateInput, Prisma.GymMembershipUncheckedUpdateInput>;
    where: Prisma.GymMembershipWhereUniqueInput;
};
export type GymMembershipUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.GymMembershipUpdateManyMutationInput, Prisma.GymMembershipUncheckedUpdateManyInput>;
    where?: Prisma.GymMembershipWhereInput;
    limit?: number;
};
export type GymMembershipUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GymMembershipSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.GymMembershipOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.GymMembershipUpdateManyMutationInput, Prisma.GymMembershipUncheckedUpdateManyInput>;
    where?: Prisma.GymMembershipWhereInput;
    limit?: number;
    include?: Prisma.GymMembershipIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type GymMembershipUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GymMembershipSelect<ExtArgs> | null;
    omit?: Prisma.GymMembershipOmit<ExtArgs> | null;
    include?: Prisma.GymMembershipInclude<ExtArgs> | null;
    where: Prisma.GymMembershipWhereUniqueInput;
    create: Prisma.XOR<Prisma.GymMembershipCreateInput, Prisma.GymMembershipUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.GymMembershipUpdateInput, Prisma.GymMembershipUncheckedUpdateInput>;
};
export type GymMembershipDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GymMembershipSelect<ExtArgs> | null;
    omit?: Prisma.GymMembershipOmit<ExtArgs> | null;
    include?: Prisma.GymMembershipInclude<ExtArgs> | null;
    where: Prisma.GymMembershipWhereUniqueInput;
};
export type GymMembershipDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.GymMembershipWhereInput;
    limit?: number;
};
export type GymMembership$staffBranchAccessArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type GymMembership$paymentsReceivedArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type GymMembershipDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.GymMembershipSelect<ExtArgs> | null;
    omit?: Prisma.GymMembershipOmit<ExtArgs> | null;
    include?: Prisma.GymMembershipInclude<ExtArgs> | null;
};
