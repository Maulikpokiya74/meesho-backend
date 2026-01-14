import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Product } from './product.schema';

@Injectable()
export class ProductsService {
  constructor(@InjectModel(Product.name) private productModel: Model<Product>) {}

  addProduct(
    storeId: string,
    input: { name: string; quantity: number; image?: string; thresholdLow?: number; thresholdCritical?: number; blocked?: boolean }
  ) {
    return this.productModel.create({ ...input, store: new Types.ObjectId(storeId) });
  }

  listProducts(storeId: string) {
  return this.productModel.find({ store: new Types.ObjectId(storeId) }).sort({ createdAt: -1 }).lean();
  }

  getOne(id: string) {
    return this.productModel.findById(id).lean();
  }

  updateProduct(id: string, update: Partial<Product> & { delete?: boolean }) {
    if ((update as any).delete) {
      return this.productModel.findByIdAndDelete(id);
    }
    return this.productModel.findByIdAndUpdate(id, update, { new: true });
  }

  addHistory(id: string, addedQuantity: number) {
    return this.productModel.findByIdAndUpdate(
      id,
      { $push: { history: { date: new Date(), addedQuantity, type: 'add' } }, $inc: { quantity: addedQuantity } },
      { new: true }
    );
  }

  removeHistory(id: string, removedQuantity: number) {
    return this.productModel.findByIdAndUpdate(
      id,
      { $push: { history: { date: new Date(), addedQuantity: removedQuantity, type: 'remove' } }, $inc: { quantity: -removedQuantity } },
      { new: true }
    );
  }

  async getHistory(id: string, from?: string, to?: string, type?: 'add' | 'remove') {
    const prod = await this.productModel.findById(id);
    if (!prod) return [];
    const fromDate = from ? new Date(from) : new Date(0);
    const toDate = to ? new Date(to) : new Date();
    let list = (prod.history || []).filter(h => h.date >= fromDate && h.date <= toDate);
    if (type) list = list.filter(h => h.type === type);
    return list;
  }
}
