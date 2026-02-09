import { Controller, Get, Query, Res } from '@nestjs/common';
import type { Response } from 'express';

@Controller('/api/users')
export class UserController {
  @Get('/hello')
  sayHello(@Query('name') name: string): string {
    return `hallo ${name}`;
  }

  @Get('/set-cookie')
  setCookie(@Query('token') token: string, @Res() response: Response) {
    response.cookie('token', token);
    response.status(200).send({
      message: 'success',
      token: token,
    });
  }
}
