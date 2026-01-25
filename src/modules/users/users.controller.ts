import { Body, Controller, Get, Param, Post, Query, UnauthorizedException } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private users: UsersService) {}

  @Post()
  create(@Body() body: { storeId: string; name: string; password: string }) {
    return this.users.createUser(body.storeId, body.name, body.password);
  }

  @Get()
  list(@Query('storeId') storeId: string) {
    return this.users.listUsers(storeId);
  }

  @Post(':id/entries')
  addEntry(
    @Param('id') id: string,
    @Body() body: { password: string; amount: number; type: 'income' | 'expense'; description: string },
  ) {
    return this.users.addEntry(id, body.password, body.amount, body.type, body.description);
  }

  @Post(':id/verify')
  verify(
    @Param('id') id: string,
    @Body() body: { password: string },
  ) {
    return this.users.verifyPassword(id, body.password);
  }

  @Get('entries')
  getEntries(@Query('id') id: string, @Query('mode') mode: string) {
    if (mode !== 'view') {
      throw new UnauthorizedException('Invalid mode');
    }
    return this.users.getEntries(id);
  }
}
