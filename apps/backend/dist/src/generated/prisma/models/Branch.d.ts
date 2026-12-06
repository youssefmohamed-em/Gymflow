import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type BranchModel = runtime.Types.Result.DefaultSelection<Prisma.$BranchPayload>;
export type AggregateBranch = {
    _count: BranchCountAggregateOutputType | null;
    _min: BranchMinAggregateOutputType | null;
    _max: BranchMaxAggregateOutputType | null;
};
export type BranchMinAggregateOutputType = {
    id: string | null;
    gymId: string | null;
    name: string | null;
    code: string | null;
    phone: string | null;
    address: string | null;
    status: $Enums.BranchStatus | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type BranchMaxAggregateOutputType = {
    id: string | null;
    gymId: string | null;
    name: string | null;
    code: string | null;
    phone: string | null;
    address: string | null;
    status: $Enums.BranchStatus | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type BranchCountAggregateOutputType = {
    id: number;
    gymId: number;
    name: number;
    code: number;
    phone: number;
    address: number;
    status: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type BranchMinAggregateInputType = {
    id?: true;
    gymId?: true;
    name?: true;
    code?: true;
    phone?: true;
    address?: true;
    status?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type BranchMaxAggregateInputType = {
    id?: true;
    gymId?: true;
    name?: true;
    code?: true;
    phone?: true;
    address?: true;
    status?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type BranchCountAggregateInputType = {
    id?: true;
    gymId?: true;
    name?: true;
    code?: true;
    phone?: true;
    address?: true;
    status?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type BranchAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BranchWhereInput;
    orderBy?: Prisma.BranchOrderByWithRelationInput | Prisma.BranchOrderByWithRelationInput[];
    cursor?: Prisma.BranchWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | BranchCountAggregateInputType;
    _min?: BranchMinAggregateInputType;
    _max?: BranchMaxAggregateInputType;
};
export type GetBranchAggregateType<T extends BranchAggregateArgs> = {
    [P in keyof T & keyof AggregateBranch]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateBranch[P]> : Prisma.GetScalarType<T[P], AggregateBranch[P]>;
};
export type BranchGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BranchWhereInput;
    orderBy?: Prisma.BranchOrderByWithAggregationInput | Prisma.BranchOrderByWithAggregationInput[];
    by: Prisma.BranchScalarFieldEnum[] | Prisma.BranchScalarFieldEnum;
    having?: Prisma.BranchScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: BranchCountAggregateInputType | true;
    _min?: BranchMinAggregateInputType;
    _max?: BranchMaxAggregateInputType;
};
export type BranchGroupByOutputType = {
    id: string;
    gymId: string;
    name: string;
    code: string | null;
    phone: string | null;
    address: string | null;
    status: $Enums.BranchStatus;
    createdAt: Date;
    updatedAt: Date;
    _count: BranchCountAggregateOutputType | null;
    _min: BranchMinAggregateOutputType | null;
    _max: BranchMaxAggregateOutputType | null;
};
export type GetBranchGroupByPayload<T extends BranchGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<BranchGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof BranchGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], BranchGroupByOutputType[P]> : Prisma.GetScalarType<T[P], BranchGroupByOutputType[P]>;
}>>;
export type BranchWhereInput = {
    AND?: Prisma.BranchWhereInput | Prisma.BranchWhereInput[];
    OR?: Prisma.BranchWhereInput[];
    NOT?: Prisma.BranchWhereInput | Prisma.BranchWhereInput[];
    id?: Prisma.StringFilter<"Branch"> | string;
    gymId?: Prisma.StringFilter<"Branch"> | string;
    name?: Prisma.StringFilter<"Branch"> | string;
    code?: Prisma.StringNullableFilter<"Branch"> | string | null;
    phone?: Prisma.StringNullableFilter<"Branch"> | string | null;
    address?: Prisma.StringNullableFilter<"Branch"> | string | null;
    status?: Prisma.EnumBranchStatusFilter<"Branch"> | $Enums.BranchStatus;
    createdAt?: Prisma.DateTimeFilter<"Branch"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Branch"> | Date | string;
    gym?: Prisma.XOR<Prisma.GymScalarRelationFilter, Prisma.GymWhereInput>;
    staffAccess?: Prisma.StaffBranchAccessListRelationFilter;
    memberBranchAccess?: Prisma.MemberBranchAccessListRelationFilter;
    payments?: Prisma.PaymentListRelationFilter;
};
export type BranchOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    gymId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    code?: Prisma.SortOrderInput | Prisma.SortOrder;
    phone?: Prisma.SortOrderInput | Prisma.SortOrder;
    address?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    gym?: Prisma.GymOrderByWithRelationInput;
    staffAccess?: Prisma.StaffBranchAccessOrderByRelationAggregateInput;
    memberBranchAccess?: Prisma.MemberBranchAccessOrderByRelationAggregateInput;
    payments?: Prisma.PaymentOrderByRelationAggregateInput;
};
export type BranchWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    gymId_name?: Prisma.BranchGymIdNameCompoundUniqueInput;
    gymId_code?: Prisma.BranchGymIdCodeCompoundUniqueInput;
    id_gymId?: Prisma.BranchIdGymIdCompoundUniqueInput;
    AND?: Prisma.BranchWhereInput | Prisma.BranchWhereInput[];
    OR?: Prisma.BranchWhereInput[];
    NOT?: Prisma.BranchWhereInput | Prisma.BranchWhereInput[];
    gymId?: Prisma.StringFilter<"Branch"> | string;
    name?: Prisma.StringFilter<"Branch"> | string;
    code?: Prisma.StringNullableFilter<"Branch"> | string | null;
    phone?: Prisma.StringNullableFilter<"Branch"> | string | null;
    address?: Prisma.StringNullableFilter<"Branch"> | string | null;
    status?: Prisma.EnumBranchStatusFilter<"Branch"> | $Enums.BranchStatus;
    createdAt?: Prisma.DateTimeFilter<"Branch"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Branch"> | Date | string;
    gym?: Prisma.XOR<Prisma.GymScalarRelationFilter, Prisma.GymWhereInput>;
    staffAccess?: Prisma.StaffBranchAccessListRelationFilter;
    memberBranchAccess?: Prisma.MemberBranchAccessListRelationFilter;
    payments?: Prisma.PaymentListRelationFilter;
}, "id" | "gymId_name" | "gymId_code" | "id_gymId">;
export type BranchOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    gymId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    code?: Prisma.SortOrderInput | Prisma.SortOrder;
    phone?: Prisma.SortOrderInput | Prisma.SortOrder;
    address?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.BranchCountOrderByAggregateInput;
    _max?: Prisma.BranchMaxOrderByAggregateInput;
    _min?: Prisma.BranchMinOrderByAggregateInput;
};
export type BranchScalarWhereWithAggregatesInput = {
    AND?: Prisma.BranchScalarWhereWithAggregatesInput | Prisma.BranchScalarWhereWithAggregatesInput[];
    OR?: Prisma.BranchScalarWhereWithAggregatesInput[];
    NOT?: Prisma.BranchScalarWhereWithAggregatesInput | Prisma.BranchScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Branch"> | string;
    gymId?: Prisma.StringWithAggregatesFilter<"Branch"> | string;
    name?: Prisma.StringWithAggregatesFilter<"Branch"> | string;
    code?: Prisma.StringNullableWithAggregatesFilter<"Branch"> | string | null;
    phone?: Prisma.StringNullableWithAggregatesFilter<"Branch"> | string | null;
    address?: Prisma.StringNullableWithAggregatesFilter<"Branch"> | string | null;
    status?: Prisma.EnumBranchStatusWithAggregatesFilter<"Branch"> | $Enums.BranchStatus;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Branch"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Branch"> | Date | string;
};
export type BranchCreateInput = {
    id?: string;
    name: string;
    code?: string | null;
    phone?: string | null;
    address?: string | null;
    status?: $Enums.BranchStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    gym: Prisma.GymCreateNestedOneWithoutBranchesInput;
    staffAccess?: Prisma.StaffBranchAccessCreateNestedManyWithoutBranchInput;
    memberBranchAccess?: Prisma.MemberBranchAccessCreateNestedManyWithoutBranchInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutBranchInput;
};
export type BranchUncheckedCreateInput = {
    id?: string;
    gymId: string;
    name: string;
    code?: string | null;
    phone?: string | null;
    address?: string | null;
    status?: $Enums.BranchStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    staffAccess?: Prisma.StaffBranchAccessUncheckedCreateNestedManyWithoutBranchInput;
    memberBranchAccess?: Prisma.MemberBranchAccessUncheckedCreateNestedManyWithoutBranchInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutBranchInput;
};
export type BranchUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumBranchStatusFieldUpdateOperationsInput | $Enums.BranchStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    gym?: Prisma.GymUpdateOneRequiredWithoutBranchesNestedInput;
    staffAccess?: Prisma.StaffBranchAccessUpdateManyWithoutBranchNestedInput;
    memberBranchAccess?: Prisma.MemberBranchAccessUpdateManyWithoutBranchNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutBranchNestedInput;
};
export type BranchUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    gymId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumBranchStatusFieldUpdateOperationsInput | $Enums.BranchStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    staffAccess?: Prisma.StaffBranchAccessUncheckedUpdateManyWithoutBranchNestedInput;
    memberBranchAccess?: Prisma.MemberBranchAccessUncheckedUpdateManyWithoutBranchNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutBranchNestedInput;
};
export type BranchCreateManyInput = {
    id?: string;
    gymId: string;
    name: string;
    code?: string | null;
    phone?: string | null;
    address?: string | null;
    status?: $Enums.BranchStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type BranchUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumBranchStatusFieldUpdateOperationsInput | $Enums.BranchStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BranchUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    gymId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumBranchStatusFieldUpdateOperationsInput | $Enums.BranchStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BranchListRelationFilter = {
    every?: Prisma.BranchWhereInput;
    some?: Prisma.BranchWhereInput;
    none?: Prisma.BranchWhereInput;
};
export type BranchOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type BranchGymIdNameCompoundUniqueInput = {
    gymId: string;
    name: string;
};
export type BranchGymIdCodeCompoundUniqueInput = {
    gymId: string;
    code: string;
};
export type BranchIdGymIdCompoundUniqueInput = {
    id: string;
    gymId: string;
};
export type BranchCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    gymId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    address?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type BranchMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    gymId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    address?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type BranchMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    gymId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    address?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type BranchScalarRelationFilter = {
    is?: Prisma.BranchWhereInput;
    isNot?: Prisma.BranchWhereInput;
};
export type BranchCreateNestedManyWithoutGymInput = {
    create?: Prisma.XOR<Prisma.BranchCreateWithoutGymInput, Prisma.BranchUncheckedCreateWithoutGymInput> | Prisma.BranchCreateWithoutGymInput[] | Prisma.BranchUncheckedCreateWithoutGymInput[];
    connectOrCreate?: Prisma.BranchCreateOrConnectWithoutGymInput | Prisma.BranchCreateOrConnectWithoutGymInput[];
    createMany?: Prisma.BranchCreateManyGymInputEnvelope;
    connect?: Prisma.BranchWhereUniqueInput | Prisma.BranchWhereUniqueInput[];
};
export type BranchUncheckedCreateNestedManyWithoutGymInput = {
    create?: Prisma.XOR<Prisma.BranchCreateWithoutGymInput, Prisma.BranchUncheckedCreateWithoutGymInput> | Prisma.BranchCreateWithoutGymInput[] | Prisma.BranchUncheckedCreateWithoutGymInput[];
    connectOrCreate?: Prisma.BranchCreateOrConnectWithoutGymInput | Prisma.BranchCreateOrConnectWithoutGymInput[];
    createMany?: Prisma.BranchCreateManyGymInputEnvelope;
    connect?: Prisma.BranchWhereUniqueInput | Prisma.BranchWhereUniqueInput[];
};
export type BranchUpdateManyWithoutGymNestedInput = {
    create?: Prisma.XOR<Prisma.BranchCreateWithoutGymInput, Prisma.BranchUncheckedCreateWithoutGymInput> | Prisma.BranchCreateWithoutGymInput[] | Prisma.BranchUncheckedCreateWithoutGymInput[];
    connectOrCreate?: Prisma.BranchCreateOrConnectWithoutGymInput | Prisma.BranchCreateOrConnectWithoutGymInput[];
    upsert?: Prisma.BranchUpsertWithWhereUniqueWithoutGymInput | Prisma.BranchUpsertWithWhereUniqueWithoutGymInput[];
    createMany?: Prisma.BranchCreateManyGymInputEnvelope;
    set?: Prisma.BranchWhereUniqueInput | Prisma.BranchWhereUniqueInput[];
    disconnect?: Prisma.BranchWhereUniqueInput | Prisma.BranchWhereUniqueInput[];
    delete?: Prisma.BranchWhereUniqueInput | Prisma.BranchWhereUniqueInput[];
    connect?: Prisma.BranchWhereUniqueInput | Prisma.BranchWhereUniqueInput[];
    update?: Prisma.BranchUpdateWithWhereUniqueWithoutGymInput | Prisma.BranchUpdateWithWhereUniqueWithoutGymInput[];
    updateMany?: Prisma.BranchUpdateManyWithWhereWithoutGymInput | Prisma.BranchUpdateManyWithWhereWithoutGymInput[];
    deleteMany?: Prisma.BranchScalarWhereInput | Prisma.BranchScalarWhereInput[];
};
export type BranchUncheckedUpdateManyWithoutGymNestedInput = {
    create?: Prisma.XOR<Prisma.BranchCreateWithoutGymInput, Prisma.BranchUncheckedCreateWithoutGymInput> | Prisma.BranchCreateWithoutGymInput[] | Prisma.BranchUncheckedCreateWithoutGymInput[];
    connectOrCreate?: Prisma.BranchCreateOrConnectWithoutGymInput | Prisma.BranchCreateOrConnectWithoutGymInput[];
    upsert?: Prisma.BranchUpsertWithWhereUniqueWithoutGymInput | Prisma.BranchUpsertWithWhereUniqueWithoutGymInput[];
    createMany?: Prisma.BranchCreateManyGymInputEnvelope;
    set?: Prisma.BranchWhereUniqueInput | Prisma.BranchWhereUniqueInput[];
    disconnect?: Prisma.BranchWhereUniqueInput | Prisma.BranchWhereUniqueInput[];
    delete?: Prisma.BranchWhereUniqueInput | Prisma.BranchWhereUniqueInput[];
    connect?: Prisma.BranchWhereUniqueInput | Prisma.BranchWhereUniqueInput[];
    update?: Prisma.BranchUpdateWithWhereUniqueWithoutGymInput | Prisma.BranchUpdateWithWhereUniqueWithoutGymInput[];
    updateMany?: Prisma.BranchUpdateManyWithWhereWithoutGymInput | Prisma.BranchUpdateManyWithWhereWithoutGymInput[];
    deleteMany?: Prisma.BranchScalarWhereInput | Prisma.BranchScalarWhereInput[];
};
export type EnumBranchStatusFieldUpdateOperationsInput = {
    set?: $Enums.BranchStatus;
};
export type BranchCreateNestedOneWithoutStaffAccessInput = {
    create?: Prisma.XOR<Prisma.BranchCreateWithoutStaffAccessInput, Prisma.BranchUncheckedCreateWithoutStaffAccessInput>;
    connectOrCreate?: Prisma.BranchCreateOrConnectWithoutStaffAccessInput;
    connect?: Prisma.BranchWhereUniqueInput;
};
export type BranchUpdateOneRequiredWithoutStaffAccessNestedInput = {
    create?: Prisma.XOR<Prisma.BranchCreateWithoutStaffAccessInput, Prisma.BranchUncheckedCreateWithoutStaffAccessInput>;
    connectOrCreate?: Prisma.BranchCreateOrConnectWithoutStaffAccessInput;
    upsert?: Prisma.BranchUpsertWithoutStaffAccessInput;
    connect?: Prisma.BranchWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.BranchUpdateToOneWithWhereWithoutStaffAccessInput, Prisma.BranchUpdateWithoutStaffAccessInput>, Prisma.BranchUncheckedUpdateWithoutStaffAccessInput>;
};
export type BranchCreateNestedOneWithoutMemberBranchAccessInput = {
    create?: Prisma.XOR<Prisma.BranchCreateWithoutMemberBranchAccessInput, Prisma.BranchUncheckedCreateWithoutMemberBranchAccessInput>;
    connectOrCreate?: Prisma.BranchCreateOrConnectWithoutMemberBranchAccessInput;
    connect?: Prisma.BranchWhereUniqueInput;
};
export type BranchUpdateOneRequiredWithoutMemberBranchAccessNestedInput = {
    create?: Prisma.XOR<Prisma.BranchCreateWithoutMemberBranchAccessInput, Prisma.BranchUncheckedCreateWithoutMemberBranchAccessInput>;
    connectOrCreate?: Prisma.BranchCreateOrConnectWithoutMemberBranchAccessInput;
    upsert?: Prisma.BranchUpsertWithoutMemberBranchAccessInput;
    connect?: Prisma.BranchWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.BranchUpdateToOneWithWhereWithoutMemberBranchAccessInput, Prisma.BranchUpdateWithoutMemberBranchAccessInput>, Prisma.BranchUncheckedUpdateWithoutMemberBranchAccessInput>;
};
export type BranchCreateNestedOneWithoutPaymentsInput = {
    create?: Prisma.XOR<Prisma.BranchCreateWithoutPaymentsInput, Prisma.BranchUncheckedCreateWithoutPaymentsInput>;
    connectOrCreate?: Prisma.BranchCreateOrConnectWithoutPaymentsInput;
    connect?: Prisma.BranchWhereUniqueInput;
};
export type BranchUpdateOneRequiredWithoutPaymentsNestedInput = {
    create?: Prisma.XOR<Prisma.BranchCreateWithoutPaymentsInput, Prisma.BranchUncheckedCreateWithoutPaymentsInput>;
    connectOrCreate?: Prisma.BranchCreateOrConnectWithoutPaymentsInput;
    upsert?: Prisma.BranchUpsertWithoutPaymentsInput;
    connect?: Prisma.BranchWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.BranchUpdateToOneWithWhereWithoutPaymentsInput, Prisma.BranchUpdateWithoutPaymentsInput>, Prisma.BranchUncheckedUpdateWithoutPaymentsInput>;
};
export type BranchCreateWithoutGymInput = {
    id?: string;
    name: string;
    code?: string | null;
    phone?: string | null;
    address?: string | null;
    status?: $Enums.BranchStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    staffAccess?: Prisma.StaffBranchAccessCreateNestedManyWithoutBranchInput;
    memberBranchAccess?: Prisma.MemberBranchAccessCreateNestedManyWithoutBranchInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutBranchInput;
};
export type BranchUncheckedCreateWithoutGymInput = {
    id?: string;
    name: string;
    code?: string | null;
    phone?: string | null;
    address?: string | null;
    status?: $Enums.BranchStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    staffAccess?: Prisma.StaffBranchAccessUncheckedCreateNestedManyWithoutBranchInput;
    memberBranchAccess?: Prisma.MemberBranchAccessUncheckedCreateNestedManyWithoutBranchInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutBranchInput;
};
export type BranchCreateOrConnectWithoutGymInput = {
    where: Prisma.BranchWhereUniqueInput;
    create: Prisma.XOR<Prisma.BranchCreateWithoutGymInput, Prisma.BranchUncheckedCreateWithoutGymInput>;
};
export type BranchCreateManyGymInputEnvelope = {
    data: Prisma.BranchCreateManyGymInput | Prisma.BranchCreateManyGymInput[];
    skipDuplicates?: boolean;
};
export type BranchUpsertWithWhereUniqueWithoutGymInput = {
    where: Prisma.BranchWhereUniqueInput;
    update: Prisma.XOR<Prisma.BranchUpdateWithoutGymInput, Prisma.BranchUncheckedUpdateWithoutGymInput>;
    create: Prisma.XOR<Prisma.BranchCreateWithoutGymInput, Prisma.BranchUncheckedCreateWithoutGymInput>;
};
export type BranchUpdateWithWhereUniqueWithoutGymInput = {
    where: Prisma.BranchWhereUniqueInput;
    data: Prisma.XOR<Prisma.BranchUpdateWithoutGymInput, Prisma.BranchUncheckedUpdateWithoutGymInput>;
};
export type BranchUpdateManyWithWhereWithoutGymInput = {
    where: Prisma.BranchScalarWhereInput;
    data: Prisma.XOR<Prisma.BranchUpdateManyMutationInput, Prisma.BranchUncheckedUpdateManyWithoutGymInput>;
};
export type BranchScalarWhereInput = {
    AND?: Prisma.BranchScalarWhereInput | Prisma.BranchScalarWhereInput[];
    OR?: Prisma.BranchScalarWhereInput[];
    NOT?: Prisma.BranchScalarWhereInput | Prisma.BranchScalarWhereInput[];
    id?: Prisma.StringFilter<"Branch"> | string;
    gymId?: Prisma.StringFilter<"Branch"> | string;
    name?: Prisma.StringFilter<"Branch"> | string;
    code?: Prisma.StringNullableFilter<"Branch"> | string | null;
    phone?: Prisma.StringNullableFilter<"Branch"> | string | null;
    address?: Prisma.StringNullableFilter<"Branch"> | string | null;
    status?: Prisma.EnumBranchStatusFilter<"Branch"> | $Enums.BranchStatus;
    createdAt?: Prisma.DateTimeFilter<"Branch"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Branch"> | Date | string;
};
export type BranchCreateWithoutStaffAccessInput = {
    id?: string;
    name: string;
    code?: string | null;
    phone?: string | null;
    address?: string | null;
    status?: $Enums.BranchStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    gym: Prisma.GymCreateNestedOneWithoutBranchesInput;
    memberBranchAccess?: Prisma.MemberBranchAccessCreateNestedManyWithoutBranchInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutBranchInput;
};
export type BranchUncheckedCreateWithoutStaffAccessInput = {
    id?: string;
    gymId: string;
    name: string;
    code?: string | null;
    phone?: string | null;
    address?: string | null;
    status?: $Enums.BranchStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    memberBranchAccess?: Prisma.MemberBranchAccessUncheckedCreateNestedManyWithoutBranchInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutBranchInput;
};
export type BranchCreateOrConnectWithoutStaffAccessInput = {
    where: Prisma.BranchWhereUniqueInput;
    create: Prisma.XOR<Prisma.BranchCreateWithoutStaffAccessInput, Prisma.BranchUncheckedCreateWithoutStaffAccessInput>;
};
export type BranchUpsertWithoutStaffAccessInput = {
    update: Prisma.XOR<Prisma.BranchUpdateWithoutStaffAccessInput, Prisma.BranchUncheckedUpdateWithoutStaffAccessInput>;
    create: Prisma.XOR<Prisma.BranchCreateWithoutStaffAccessInput, Prisma.BranchUncheckedCreateWithoutStaffAccessInput>;
    where?: Prisma.BranchWhereInput;
};
export type BranchUpdateToOneWithWhereWithoutStaffAccessInput = {
    where?: Prisma.BranchWhereInput;
    data: Prisma.XOR<Prisma.BranchUpdateWithoutStaffAccessInput, Prisma.BranchUncheckedUpdateWithoutStaffAccessInput>;
};
export type BranchUpdateWithoutStaffAccessInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumBranchStatusFieldUpdateOperationsInput | $Enums.BranchStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    gym?: Prisma.GymUpdateOneRequiredWithoutBranchesNestedInput;
    memberBranchAccess?: Prisma.MemberBranchAccessUpdateManyWithoutBranchNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutBranchNestedInput;
};
export type BranchUncheckedUpdateWithoutStaffAccessInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    gymId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumBranchStatusFieldUpdateOperationsInput | $Enums.BranchStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    memberBranchAccess?: Prisma.MemberBranchAccessUncheckedUpdateManyWithoutBranchNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutBranchNestedInput;
};
export type BranchCreateWithoutMemberBranchAccessInput = {
    id?: string;
    name: string;
    code?: string | null;
    phone?: string | null;
    address?: string | null;
    status?: $Enums.BranchStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    gym: Prisma.GymCreateNestedOneWithoutBranchesInput;
    staffAccess?: Prisma.StaffBranchAccessCreateNestedManyWithoutBranchInput;
    payments?: Prisma.PaymentCreateNestedManyWithoutBranchInput;
};
export type BranchUncheckedCreateWithoutMemberBranchAccessInput = {
    id?: string;
    gymId: string;
    name: string;
    code?: string | null;
    phone?: string | null;
    address?: string | null;
    status?: $Enums.BranchStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    staffAccess?: Prisma.StaffBranchAccessUncheckedCreateNestedManyWithoutBranchInput;
    payments?: Prisma.PaymentUncheckedCreateNestedManyWithoutBranchInput;
};
export type BranchCreateOrConnectWithoutMemberBranchAccessInput = {
    where: Prisma.BranchWhereUniqueInput;
    create: Prisma.XOR<Prisma.BranchCreateWithoutMemberBranchAccessInput, Prisma.BranchUncheckedCreateWithoutMemberBranchAccessInput>;
};
export type BranchUpsertWithoutMemberBranchAccessInput = {
    update: Prisma.XOR<Prisma.BranchUpdateWithoutMemberBranchAccessInput, Prisma.BranchUncheckedUpdateWithoutMemberBranchAccessInput>;
    create: Prisma.XOR<Prisma.BranchCreateWithoutMemberBranchAccessInput, Prisma.BranchUncheckedCreateWithoutMemberBranchAccessInput>;
    where?: Prisma.BranchWhereInput;
};
export type BranchUpdateToOneWithWhereWithoutMemberBranchAccessInput = {
    where?: Prisma.BranchWhereInput;
    data: Prisma.XOR<Prisma.BranchUpdateWithoutMemberBranchAccessInput, Prisma.BranchUncheckedUpdateWithoutMemberBranchAccessInput>;
};
export type BranchUpdateWithoutMemberBranchAccessInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumBranchStatusFieldUpdateOperationsInput | $Enums.BranchStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    gym?: Prisma.GymUpdateOneRequiredWithoutBranchesNestedInput;
    staffAccess?: Prisma.StaffBranchAccessUpdateManyWithoutBranchNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutBranchNestedInput;
};
export type BranchUncheckedUpdateWithoutMemberBranchAccessInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    gymId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumBranchStatusFieldUpdateOperationsInput | $Enums.BranchStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    staffAccess?: Prisma.StaffBranchAccessUncheckedUpdateManyWithoutBranchNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutBranchNestedInput;
};
export type BranchCreateWithoutPaymentsInput = {
    id?: string;
    name: string;
    code?: string | null;
    phone?: string | null;
    address?: string | null;
    status?: $Enums.BranchStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    gym: Prisma.GymCreateNestedOneWithoutBranchesInput;
    staffAccess?: Prisma.StaffBranchAccessCreateNestedManyWithoutBranchInput;
    memberBranchAccess?: Prisma.MemberBranchAccessCreateNestedManyWithoutBranchInput;
};
export type BranchUncheckedCreateWithoutPaymentsInput = {
    id?: string;
    gymId: string;
    name: string;
    code?: string | null;
    phone?: string | null;
    address?: string | null;
    status?: $Enums.BranchStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    staffAccess?: Prisma.StaffBranchAccessUncheckedCreateNestedManyWithoutBranchInput;
    memberBranchAccess?: Prisma.MemberBranchAccessUncheckedCreateNestedManyWithoutBranchInput;
};
export type BranchCreateOrConnectWithoutPaymentsInput = {
    where: Prisma.BranchWhereUniqueInput;
    create: Prisma.XOR<Prisma.BranchCreateWithoutPaymentsInput, Prisma.BranchUncheckedCreateWithoutPaymentsInput>;
};
export type BranchUpsertWithoutPaymentsInput = {
    update: Prisma.XOR<Prisma.BranchUpdateWithoutPaymentsInput, Prisma.BranchUncheckedUpdateWithoutPaymentsInput>;
    create: Prisma.XOR<Prisma.BranchCreateWithoutPaymentsInput, Prisma.BranchUncheckedCreateWithoutPaymentsInput>;
    where?: Prisma.BranchWhereInput;
};
export type BranchUpdateToOneWithWhereWithoutPaymentsInput = {
    where?: Prisma.BranchWhereInput;
    data: Prisma.XOR<Prisma.BranchUpdateWithoutPaymentsInput, Prisma.BranchUncheckedUpdateWithoutPaymentsInput>;
};
export type BranchUpdateWithoutPaymentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumBranchStatusFieldUpdateOperationsInput | $Enums.BranchStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    gym?: Prisma.GymUpdateOneRequiredWithoutBranchesNestedInput;
    staffAccess?: Prisma.StaffBranchAccessUpdateManyWithoutBranchNestedInput;
    memberBranchAccess?: Prisma.MemberBranchAccessUpdateManyWithoutBranchNestedInput;
};
export type BranchUncheckedUpdateWithoutPaymentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    gymId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumBranchStatusFieldUpdateOperationsInput | $Enums.BranchStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    staffAccess?: Prisma.StaffBranchAccessUncheckedUpdateManyWithoutBranchNestedInput;
    memberBranchAccess?: Prisma.MemberBranchAccessUncheckedUpdateManyWithoutBranchNestedInput;
};
export type BranchCreateManyGymInput = {
    id?: string;
    name: string;
    code?: string | null;
    phone?: string | null;
    address?: string | null;
    status?: $Enums.BranchStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type BranchUpdateWithoutGymInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumBranchStatusFieldUpdateOperationsInput | $Enums.BranchStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    staffAccess?: Prisma.StaffBranchAccessUpdateManyWithoutBranchNestedInput;
    memberBranchAccess?: Prisma.MemberBranchAccessUpdateManyWithoutBranchNestedInput;
    payments?: Prisma.PaymentUpdateManyWithoutBranchNestedInput;
};
export type BranchUncheckedUpdateWithoutGymInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumBranchStatusFieldUpdateOperationsInput | $Enums.BranchStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    staffAccess?: Prisma.StaffBranchAccessUncheckedUpdateManyWithoutBranchNestedInput;
    memberBranchAccess?: Prisma.MemberBranchAccessUncheckedUpdateManyWithoutBranchNestedInput;
    payments?: Prisma.PaymentUncheckedUpdateManyWithoutBranchNestedInput;
};
export type BranchUncheckedUpdateManyWithoutGymInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    phone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumBranchStatusFieldUpdateOperationsInput | $Enums.BranchStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BranchCountOutputType = {
    staffAccess: number;
    memberBranchAccess: number;
    payments: number;
};
export type BranchCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    staffAccess?: boolean | BranchCountOutputTypeCountStaffAccessArgs;
    memberBranchAccess?: boolean | BranchCountOutputTypeCountMemberBranchAccessArgs;
    payments?: boolean | BranchCountOutputTypeCountPaymentsArgs;
};
export type BranchCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BranchCountOutputTypeSelect<ExtArgs> | null;
};
export type BranchCountOutputTypeCountStaffAccessArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StaffBranchAccessWhereInput;
};
export type BranchCountOutputTypeCountMemberBranchAccessArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MemberBranchAccessWhereInput;
};
export type BranchCountOutputTypeCountPaymentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PaymentWhereInput;
};
export type BranchSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    gymId?: boolean;
    name?: boolean;
    code?: boolean;
    phone?: boolean;
    address?: boolean;
    status?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    gym?: boolean | Prisma.GymDefaultArgs<ExtArgs>;
    staffAccess?: boolean | Prisma.Branch$staffAccessArgs<ExtArgs>;
    memberBranchAccess?: boolean | Prisma.Branch$memberBranchAccessArgs<ExtArgs>;
    payments?: boolean | Prisma.Branch$paymentsArgs<ExtArgs>;
    _count?: boolean | Prisma.BranchCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["branch"]>;
export type BranchSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    gymId?: boolean;
    name?: boolean;
    code?: boolean;
    phone?: boolean;
    address?: boolean;
    status?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    gym?: boolean | Prisma.GymDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["branch"]>;
export type BranchSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    gymId?: boolean;
    name?: boolean;
    code?: boolean;
    phone?: boolean;
    address?: boolean;
    status?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    gym?: boolean | Prisma.GymDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["branch"]>;
export type BranchSelectScalar = {
    id?: boolean;
    gymId?: boolean;
    name?: boolean;
    code?: boolean;
    phone?: boolean;
    address?: boolean;
    status?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type BranchOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "gymId" | "name" | "code" | "phone" | "address" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["branch"]>;
export type BranchInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    gym?: boolean | Prisma.GymDefaultArgs<ExtArgs>;
    staffAccess?: boolean | Prisma.Branch$staffAccessArgs<ExtArgs>;
    memberBranchAccess?: boolean | Prisma.Branch$memberBranchAccessArgs<ExtArgs>;
    payments?: boolean | Prisma.Branch$paymentsArgs<ExtArgs>;
    _count?: boolean | Prisma.BranchCountOutputTypeDefaultArgs<ExtArgs>;
};
export type BranchIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    gym?: boolean | Prisma.GymDefaultArgs<ExtArgs>;
};
export type BranchIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    gym?: boolean | Prisma.GymDefaultArgs<ExtArgs>;
};
export type $BranchPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Branch";
    objects: {
        gym: Prisma.$GymPayload<ExtArgs>;
        staffAccess: Prisma.$StaffBranchAccessPayload<ExtArgs>[];
        memberBranchAccess: Prisma.$MemberBranchAccessPayload<ExtArgs>[];
        payments: Prisma.$PaymentPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        gymId: string;
        name: string;
        code: string | null;
        phone: string | null;
        address: string | null;
        status: $Enums.BranchStatus;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["branch"]>;
    composites: {};
};
export type BranchGetPayload<S extends boolean | null | undefined | BranchDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$BranchPayload, S>;
export type BranchCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<BranchFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: BranchCountAggregateInputType | true;
};
export interface BranchDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Branch'];
        meta: {
            name: 'Branch';
        };
    };
    findUnique<T extends BranchFindUniqueArgs>(args: Prisma.SelectSubset<T, BranchFindUniqueArgs<ExtArgs>>): Prisma.Prisma__BranchClient<runtime.Types.Result.GetResult<Prisma.$BranchPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends BranchFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, BranchFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__BranchClient<runtime.Types.Result.GetResult<Prisma.$BranchPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends BranchFindFirstArgs>(args?: Prisma.SelectSubset<T, BranchFindFirstArgs<ExtArgs>>): Prisma.Prisma__BranchClient<runtime.Types.Result.GetResult<Prisma.$BranchPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends BranchFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, BranchFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__BranchClient<runtime.Types.Result.GetResult<Prisma.$BranchPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends BranchFindManyArgs>(args?: Prisma.SelectSubset<T, BranchFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BranchPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends BranchCreateArgs>(args: Prisma.SelectSubset<T, BranchCreateArgs<ExtArgs>>): Prisma.Prisma__BranchClient<runtime.Types.Result.GetResult<Prisma.$BranchPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends BranchCreateManyArgs>(args?: Prisma.SelectSubset<T, BranchCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends BranchCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, BranchCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BranchPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends BranchDeleteArgs>(args: Prisma.SelectSubset<T, BranchDeleteArgs<ExtArgs>>): Prisma.Prisma__BranchClient<runtime.Types.Result.GetResult<Prisma.$BranchPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends BranchUpdateArgs>(args: Prisma.SelectSubset<T, BranchUpdateArgs<ExtArgs>>): Prisma.Prisma__BranchClient<runtime.Types.Result.GetResult<Prisma.$BranchPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends BranchDeleteManyArgs>(args?: Prisma.SelectSubset<T, BranchDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends BranchUpdateManyArgs>(args: Prisma.SelectSubset<T, BranchUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends BranchUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, BranchUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BranchPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends BranchUpsertArgs>(args: Prisma.SelectSubset<T, BranchUpsertArgs<ExtArgs>>): Prisma.Prisma__BranchClient<runtime.Types.Result.GetResult<Prisma.$BranchPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends BranchCountArgs>(args?: Prisma.Subset<T, BranchCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], BranchCountAggregateOutputType> : number>;
    aggregate<T extends BranchAggregateArgs>(args: Prisma.Subset<T, BranchAggregateArgs>): Prisma.PrismaPromise<GetBranchAggregateType<T>>;
    groupBy<T extends BranchGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: BranchGroupByArgs['orderBy'];
    } : {
        orderBy?: BranchGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, BranchGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBranchGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: BranchFieldRefs;
}
export interface Prisma__BranchClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    gym<T extends Prisma.GymDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.GymDefaultArgs<ExtArgs>>): Prisma.Prisma__GymClient<runtime.Types.Result.GetResult<Prisma.$GymPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    staffAccess<T extends Prisma.Branch$staffAccessArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Branch$staffAccessArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StaffBranchAccessPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    memberBranchAccess<T extends Prisma.Branch$memberBranchAccessArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Branch$memberBranchAccessArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MemberBranchAccessPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    payments<T extends Prisma.Branch$paymentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Branch$paymentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface BranchFieldRefs {
    readonly id: Prisma.FieldRef<"Branch", 'String'>;
    readonly gymId: Prisma.FieldRef<"Branch", 'String'>;
    readonly name: Prisma.FieldRef<"Branch", 'String'>;
    readonly code: Prisma.FieldRef<"Branch", 'String'>;
    readonly phone: Prisma.FieldRef<"Branch", 'String'>;
    readonly address: Prisma.FieldRef<"Branch", 'String'>;
    readonly status: Prisma.FieldRef<"Branch", 'BranchStatus'>;
    readonly createdAt: Prisma.FieldRef<"Branch", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Branch", 'DateTime'>;
}
export type BranchFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BranchSelect<ExtArgs> | null;
    omit?: Prisma.BranchOmit<ExtArgs> | null;
    include?: Prisma.BranchInclude<ExtArgs> | null;
    where: Prisma.BranchWhereUniqueInput;
};
export type BranchFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BranchSelect<ExtArgs> | null;
    omit?: Prisma.BranchOmit<ExtArgs> | null;
    include?: Prisma.BranchInclude<ExtArgs> | null;
    where: Prisma.BranchWhereUniqueInput;
};
export type BranchFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type BranchFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type BranchFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type BranchCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BranchSelect<ExtArgs> | null;
    omit?: Prisma.BranchOmit<ExtArgs> | null;
    include?: Prisma.BranchInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BranchCreateInput, Prisma.BranchUncheckedCreateInput>;
};
export type BranchCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.BranchCreateManyInput | Prisma.BranchCreateManyInput[];
    skipDuplicates?: boolean;
};
export type BranchCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BranchSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.BranchOmit<ExtArgs> | null;
    data: Prisma.BranchCreateManyInput | Prisma.BranchCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.BranchIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type BranchUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BranchSelect<ExtArgs> | null;
    omit?: Prisma.BranchOmit<ExtArgs> | null;
    include?: Prisma.BranchInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BranchUpdateInput, Prisma.BranchUncheckedUpdateInput>;
    where: Prisma.BranchWhereUniqueInput;
};
export type BranchUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.BranchUpdateManyMutationInput, Prisma.BranchUncheckedUpdateManyInput>;
    where?: Prisma.BranchWhereInput;
    limit?: number;
};
export type BranchUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BranchSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.BranchOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BranchUpdateManyMutationInput, Prisma.BranchUncheckedUpdateManyInput>;
    where?: Prisma.BranchWhereInput;
    limit?: number;
    include?: Prisma.BranchIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type BranchUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BranchSelect<ExtArgs> | null;
    omit?: Prisma.BranchOmit<ExtArgs> | null;
    include?: Prisma.BranchInclude<ExtArgs> | null;
    where: Prisma.BranchWhereUniqueInput;
    create: Prisma.XOR<Prisma.BranchCreateInput, Prisma.BranchUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.BranchUpdateInput, Prisma.BranchUncheckedUpdateInput>;
};
export type BranchDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BranchSelect<ExtArgs> | null;
    omit?: Prisma.BranchOmit<ExtArgs> | null;
    include?: Prisma.BranchInclude<ExtArgs> | null;
    where: Prisma.BranchWhereUniqueInput;
};
export type BranchDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BranchWhereInput;
    limit?: number;
};
export type Branch$staffAccessArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Branch$memberBranchAccessArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Branch$paymentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type BranchDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BranchSelect<ExtArgs> | null;
    omit?: Prisma.BranchOmit<ExtArgs> | null;
    include?: Prisma.BranchInclude<ExtArgs> | null;
};
