import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

describe('AuthController', () => {
  let controller: AuthController;
  const auth = { register: jest.fn(), login: jest.fn() };

  beforeEach(async () => {
    jest.resetAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [{ provide: AuthService, useValue: auth }],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('delegates login and returns its response', async () => {
    const dto = { email: 'test@example.com', password: 'password123' };
    const response = { accessToken: 'login-token' };
    auth.login.mockResolvedValue(response);
    expect(await controller.login(dto)).toBe(response);
    expect(auth.login).toHaveBeenCalledWith(dto);
  });

  it('delegates registration and returns its response', async () => {
    const dto = { firstName: 'Test', lastName: 'Owner', email: 'test@example.com',
      password: 'password123', gymName: 'Test', gymSlug: 'test' };
    const response = { accessToken: 'register-token' };
    auth.register.mockResolvedValue(response);
    expect(await controller.register(dto)).toBe(response);
    expect(auth.register).toHaveBeenCalledWith(dto);
  });
});
