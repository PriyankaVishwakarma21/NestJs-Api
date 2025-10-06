import { createParamDecorator, ExecutionContext } from '@nestjs/common';

// Custom Decorator to get req.user details
export const GetUser = createParamDecorator((data: unknown, ctx: ExecutionContext) => {
  const req = ctx.switchToHttp().getRequest();
  return req.user;
});
