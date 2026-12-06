export declare const PlatformRole: {
    readonly USER: "USER";
    readonly SUPER_ADMIN: "SUPER_ADMIN";
};
export type PlatformRole = (typeof PlatformRole)[keyof typeof PlatformRole];
export declare const GymRole: {
    readonly OWNER: "OWNER";
    readonly ADMIN: "ADMIN";
    readonly MANAGER: "MANAGER";
    readonly TRAINER: "TRAINER";
    readonly RECEPTIONIST: "RECEPTIONIST";
};
export type GymRole = (typeof GymRole)[keyof typeof GymRole];
export declare const BranchAccess: {
    readonly SINGLE_BRANCH: "SINGLE_BRANCH";
    readonly ALL_BRANCHES: "ALL_BRANCHES";
    readonly SELECTED_BRANCHES: "SELECTED_BRANCHES";
};
export type BranchAccess = (typeof BranchAccess)[keyof typeof BranchAccess];
export declare const MemberStatus: {
    readonly ACTIVE: "ACTIVE";
    readonly INACTIVE: "INACTIVE";
};
export type MemberStatus = (typeof MemberStatus)[keyof typeof MemberStatus];
export declare const SubscriptionStatus: {
    readonly PENDING: "PENDING";
    readonly ACTIVE: "ACTIVE";
    readonly EXPIRED: "EXPIRED";
    readonly CANCELLED: "CANCELLED";
    readonly SUSPENDED: "SUSPENDED";
};
export type SubscriptionStatus = (typeof SubscriptionStatus)[keyof typeof SubscriptionStatus];
export declare const UserStatus: {
    readonly ACTIVE: "ACTIVE";
    readonly INACTIVE: "INACTIVE";
};
export type UserStatus = (typeof UserStatus)[keyof typeof UserStatus];
export declare const GymStatus: {
    readonly TRIAL: "TRIAL";
    readonly ACTIVE: "ACTIVE";
    readonly SUSPENDED: "SUSPENDED";
    readonly CANCELLED: "CANCELLED";
};
export type GymStatus = (typeof GymStatus)[keyof typeof GymStatus];
export declare const GymMembershipStatus: {
    readonly INVITED: "INVITED";
    readonly ACTIVE: "ACTIVE";
    readonly SUSPENDED: "SUSPENDED";
};
export type GymMembershipStatus = (typeof GymMembershipStatus)[keyof typeof GymMembershipStatus];
export declare const BranchStatus: {
    readonly ACTIVE: "ACTIVE";
    readonly INACTIVE: "INACTIVE";
};
export type BranchStatus = (typeof BranchStatus)[keyof typeof BranchStatus];
export declare const PaymentMethod: {
    readonly CASH: "CASH";
    readonly CARD: "CARD";
    readonly INSTAPAY: "INSTAPAY";
    readonly OTHER: "OTHER";
};
export type PaymentMethod = (typeof PaymentMethod)[keyof typeof PaymentMethod];
export declare const PaymentStatus: {
    readonly PENDING: "PENDING";
    readonly PAID: "PAID";
    readonly FAILED: "FAILED";
    readonly REFUNDED: "REFUNDED";
};
export type PaymentStatus = (typeof PaymentStatus)[keyof typeof PaymentStatus];
