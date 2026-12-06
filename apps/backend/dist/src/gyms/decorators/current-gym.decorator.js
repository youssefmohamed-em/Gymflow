"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CurrentGym = void 0;
const common_1 = require("@nestjs/common");
exports.CurrentGym = (0, common_1.createParamDecorator)((_data, context) => {
    const gym = context.switchToHttp().getRequest().gymContext;
    if (!gym)
        throw new common_1.InternalServerErrorException('Verified gym context is missing.');
    return gym;
});
//# sourceMappingURL=current-gym.decorator.js.map