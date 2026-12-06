"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentStatus = exports.PaymentMethod = exports.BranchStatus = exports.GymMembershipStatus = exports.GymStatus = exports.UserStatus = exports.SubscriptionStatus = exports.MemberStatus = exports.BranchAccess = exports.GymRole = exports.PlatformRole = void 0;
exports.PlatformRole = {
    USER: 'USER',
    SUPER_ADMIN: 'SUPER_ADMIN'
};
exports.GymRole = {
    OWNER: 'OWNER',
    ADMIN: 'ADMIN',
    MANAGER: 'MANAGER',
    TRAINER: 'TRAINER',
    RECEPTIONIST: 'RECEPTIONIST'
};
exports.BranchAccess = {
    SINGLE_BRANCH: 'SINGLE_BRANCH',
    ALL_BRANCHES: 'ALL_BRANCHES',
    SELECTED_BRANCHES: 'SELECTED_BRANCHES'
};
exports.MemberStatus = {
    ACTIVE: 'ACTIVE',
    INACTIVE: 'INACTIVE'
};
exports.SubscriptionStatus = {
    PENDING: 'PENDING',
    ACTIVE: 'ACTIVE',
    EXPIRED: 'EXPIRED',
    CANCELLED: 'CANCELLED',
    SUSPENDED: 'SUSPENDED'
};
exports.UserStatus = {
    ACTIVE: 'ACTIVE',
    INACTIVE: 'INACTIVE'
};
exports.GymStatus = {
    TRIAL: 'TRIAL',
    ACTIVE: 'ACTIVE',
    SUSPENDED: 'SUSPENDED',
    CANCELLED: 'CANCELLED'
};
exports.GymMembershipStatus = {
    INVITED: 'INVITED',
    ACTIVE: 'ACTIVE',
    SUSPENDED: 'SUSPENDED'
};
exports.BranchStatus = {
    ACTIVE: 'ACTIVE',
    INACTIVE: 'INACTIVE'
};
exports.PaymentMethod = {
    CASH: 'CASH',
    CARD: 'CARD',
    INSTAPAY: 'INSTAPAY',
    OTHER: 'OTHER'
};
exports.PaymentStatus = {
    PENDING: 'PENDING',
    PAID: 'PAID',
    FAILED: 'FAILED',
    REFUNDED: 'REFUNDED'
};
//# sourceMappingURL=enums.js.map