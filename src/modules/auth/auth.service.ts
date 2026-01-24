import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { Store } from './store.schema';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(Store.name) private storeModel: Model<Store>,
    private jwt: JwtService,
  ) {}

  async createStore(name: string, password: string) {
    const existing = await this.storeModel.findOne({ name });
    if (existing) return { ok: false, message: 'Store already exists' };
    const hash = await bcrypt.hash(password, 10);
    const store = await this.storeModel.create({ name, password: hash });
    return { ok: true, id: store._id };
  }

  async login(name: string, password: string) {
    const store = await this.storeModel.findOne({ name });
    if (!store) throw new UnauthorizedException('Invalid credentials');
    const match = await bcrypt.compare(password, store.password);
    if (!match) throw new UnauthorizedException('Invalid credentials');
    const token = await this.jwt.signAsync({ sub: store._id.toString(), name: store.name });
    return { token, storeId: store._id.toString() };
  }
}
