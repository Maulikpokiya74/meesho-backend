import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { User } from './user.schema';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  async createUser(storeId: string, name: string, password: string) {
    const storeObj = new Types.ObjectId(storeId);
    const existing = await this.userModel.findOne({ store: storeObj, name });
    if (existing) {
      throw new UnauthorizedException('User already exists in this store');
    }
    const user = await this.userModel.create({ name, password, store: storeObj });
    return { id: user._id };
  }

  async listUsers(storeId: string) {
    const storeObj = new Types.ObjectId(storeId);
    return this.userModel.find({ store: storeObj });
  }

  async addEntry(
    userId: string,
    password: string,
    amount: number | string,
    type: 'income' | 'expense',
    description: string,
  ) {
    const user = await this.userModel.findById(userId);
    if (!user) throw new UnauthorizedException('User not found');
    if (user.password !== password) throw new UnauthorizedException('Invalid password');

    // Coerce and validate inputs to avoid CastErrors
    const numericAmount = typeof amount === 'string' ? Number(amount) : amount;
    if (!Number.isFinite(numericAmount)) {
      throw new UnauthorizedException('Invalid amount');
    }
    if (type !== 'income' && type !== 'expense') {
      throw new UnauthorizedException('Invalid entry type');
    }
    const safeDescription = description ?? '';

    user.entries.push({ amount: numericAmount, type, description: safeDescription, date: new Date() });
    await user.save();
    return { ok: true };
  }

  async verifyPassword(userId: string, password: string) {
    const user = await this.userModel.findById(userId);
    if (!user) throw new UnauthorizedException('User not found');
    if (user.password !== password) throw new UnauthorizedException('Invalid password');
    return { ok: true };
  }

  async getEntries(userId: string) {
    const user = await this.userModel.findById(userId);
    if (!user) throw new UnauthorizedException('User not found');
    return { entries: user.entries };
  }
}
