import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  @Post('create-store')
  createStore(@Body() body: { name: string; password: string }) {
    return this.auth.createStore(body.name, body.password);
  }

  @Post('login')
  login(@Body() body: { name: string; password: string }) {
    return this.auth.login(body.name, body.password);
  }
}
