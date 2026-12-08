"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MembersController = void 0;
const common_1 = require("@nestjs/common");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const current_gym_decorator_1 = require("../gyms/decorators/current-gym.decorator");
const gym_context_guard_1 = require("../gyms/guards/gym-context.guard");
const change_member_status_dto_1 = require("./dto/change-member-status.dto");
const create_member_dto_1 = require("./dto/create-member.dto");
const list_members_dto_1 = require("./dto/list-members.dto");
const member_id_dto_1 = require("./dto/member-id.dto");
const update_member_dto_1 = require("./dto/update-member.dto");
const members_service_1 = require("./members.service");
let MembersController = class MembersController {
    members;
    constructor(members) {
        this.members = members;
    }
    create(context, dto) {
        return this.members.create(context, dto);
    }
    list(context, query) {
        return this.members.list(context, query);
    }
    get(context, params) {
        return this.members.get(context, params.id);
    }
    update(context, params, dto) {
        return this.members.update(context, params.id, dto);
    }
    changeStatus(context, params, dto) {
        return this.members.changeStatus(context, params.id, dto);
    }
};
exports.MembersController = MembersController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, current_gym_decorator_1.CurrentGym)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, create_member_dto_1.CreateMemberDto]),
    __metadata("design:returntype", void 0)
], MembersController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, current_gym_decorator_1.CurrentGym)()),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, list_members_dto_1.ListMembersDto]),
    __metadata("design:returntype", void 0)
], MembersController.prototype, "list", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, current_gym_decorator_1.CurrentGym)()),
    __param(1, (0, common_1.Param)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, member_id_dto_1.MemberIdDto]),
    __metadata("design:returntype", void 0)
], MembersController.prototype, "get", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, current_gym_decorator_1.CurrentGym)()),
    __param(1, (0, common_1.Param)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, member_id_dto_1.MemberIdDto, update_member_dto_1.UpdateMemberDto]),
    __metadata("design:returntype", void 0)
], MembersController.prototype, "update", null);
__decorate([
    (0, common_1.Patch)(':id/status'),
    __param(0, (0, current_gym_decorator_1.CurrentGym)()),
    __param(1, (0, common_1.Param)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, member_id_dto_1.MemberIdDto, change_member_status_dto_1.ChangeMemberStatusDto]),
    __metadata("design:returntype", void 0)
], MembersController.prototype, "changeStatus", null);
exports.MembersController = MembersController = __decorate([
    (0, common_1.Controller)('members'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, gym_context_guard_1.GymContextGuard),
    __metadata("design:paramtypes", [members_service_1.MembersService])
], MembersController);
//# sourceMappingURL=members.controller.js.map