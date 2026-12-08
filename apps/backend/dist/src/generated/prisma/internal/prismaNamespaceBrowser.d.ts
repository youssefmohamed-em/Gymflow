import * as runtime from "@prisma/client/runtime/index-browser";
export type * from '../models.js';
export type * from './prismaNamespace.js';
export declare const Decimal: typeof runtime.Decimal;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
export declare const DbNull: import("@prisma/client-runtime-utils").DbNullClass;
export declare const JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
export declare const AnyNull: import("@prisma/client-runtime-utils").AnyNullClass;
export declare const ModelName: {
    readonly User: "User";
    readonly Gym: "Gym";
    readonly GymMembership: "GymMembership";
    readonly Branch: "Branch";
    readonly StaffBranchAccess: "StaffBranchAccess";
    readonly Member: "Member";
    readonly MembershipPlan: "MembershipPlan";
    readonly MemberSubscription: "MemberSubscription";
    readonly MemberBranchAccess: "MemberBranchAccess";
    readonly Payment: "Payment";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const UserScalarFieldEnum: {
    readonly id: "id";
    readonly firstName: "firstName";
    readonly lastName: "lastName";
    readonly email: "email";
    readonly passwordHash: "passwordHash";
    readonly phone: "phone";
    readonly status: "status";
    readonly platformRole: "platformRole";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum];
export declare const GymScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly slug: "slug";
    readonly email: "email";
    readonly phone: "phone";
    readonly status: "status";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type GymScalarFieldEnum = (typeof GymScalarFieldEnum)[keyof typeof GymScalarFieldEnum];
export declare const GymMembershipScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly gymId: "gymId";
    readonly role: "role";
    readonly status: "status";
    readonly joinedAt: "joinedAt";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type GymMembershipScalarFieldEnum = (typeof GymMembershipScalarFieldEnum)[keyof typeof GymMembershipScalarFieldEnum];
export declare const BranchScalarFieldEnum: {
    readonly id: "id";
    readonly gymId: "gymId";
    readonly name: "name";
    readonly code: "code";
    readonly phone: "phone";
    readonly address: "address";
    readonly status: "status";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type BranchScalarFieldEnum = (typeof BranchScalarFieldEnum)[keyof typeof BranchScalarFieldEnum];
export declare const StaffBranchAccessScalarFieldEnum: {
    readonly id: "id";
    readonly gymId: "gymId";
    readonly membershipId: "membershipId";
    readonly branchId: "branchId";
    readonly createdAt: "createdAt";
};
export type StaffBranchAccessScalarFieldEnum = (typeof StaffBranchAccessScalarFieldEnum)[keyof typeof StaffBranchAccessScalarFieldEnum];
export declare const MemberScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly gymId: "gymId";
    readonly firstName: "firstName";
    readonly lastName: "lastName";
    readonly email: "email";
    readonly phone: "phone";
    readonly status: "status";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type MemberScalarFieldEnum = (typeof MemberScalarFieldEnum)[keyof typeof MemberScalarFieldEnum];
export declare const MembershipPlanScalarFieldEnum: {
    readonly id: "id";
    readonly gymId: "gymId";
    readonly name: "name";
    readonly description: "description";
    readonly accessType: "accessType";
    readonly durationDays: "durationDays";
    readonly price: "price";
    readonly isActive: "isActive";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type MembershipPlanScalarFieldEnum = (typeof MembershipPlanScalarFieldEnum)[keyof typeof MembershipPlanScalarFieldEnum];
export declare const MemberSubscriptionScalarFieldEnum: {
    readonly id: "id";
    readonly gymId: "gymId";
    readonly memberId: "memberId";
    readonly planId: "planId";
    readonly accessType: "accessType";
    readonly status: "status";
    readonly startDate: "startDate";
    readonly endDate: "endDate";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type MemberSubscriptionScalarFieldEnum = (typeof MemberSubscriptionScalarFieldEnum)[keyof typeof MemberSubscriptionScalarFieldEnum];
export declare const MemberBranchAccessScalarFieldEnum: {
    readonly id: "id";
    readonly gymId: "gymId";
    readonly subscriptionId: "subscriptionId";
    readonly branchId: "branchId";
    readonly createdAt: "createdAt";
};
export type MemberBranchAccessScalarFieldEnum = (typeof MemberBranchAccessScalarFieldEnum)[keyof typeof MemberBranchAccessScalarFieldEnum];
export declare const PaymentScalarFieldEnum: {
    readonly id: "id";
    readonly gymId: "gymId";
    readonly subscriptionId: "subscriptionId";
    readonly branchId: "branchId";
    readonly receivedByMembershipId: "receivedByMembershipId";
    readonly amount: "amount";
    readonly currency: "currency";
    readonly method: "method";
    readonly status: "status";
    readonly reference: "reference";
    readonly notes: "notes";
    readonly paidAt: "paidAt";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type PaymentScalarFieldEnum = (typeof PaymentScalarFieldEnum)[keyof typeof PaymentScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
