/// <reference types="jest" />
import { UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { JwtAuthGuard } from './jwt-auth.guard';

describe('JwtAuthGuard', () => {
  const guard = new JwtAuthGuard();
  it('uses the Passport jwt guard', () => {
    expect(guard).toBeInstanceOf(AuthGuard('jwt'));
  });
  it('returns the authenticated user', () => {
    const user = { id: 'user-1' };
    expect(guard.handleRequest(null, user, null, {} as never)).toBe(user);
  });
  it('rejects missing authentication', () => {
    expect(() => { guard.handleRequest<unknown>(null, false, null, {} as never); }).toThrow(UnauthorizedException);
  });
  it('preserves authentication errors', () => {
    const error = new UnauthorizedException('Inactive user');
    expect(() => { guard.handleRequest<unknown>(error, false, null, {} as never); }).toThrow(error);
  });
});
