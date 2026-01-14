import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Product extends Document {
  @Prop({ required: true })
  name!: string;

  @Prop({ required: true, default: 0 })
  quantity!: number;

  @Prop()
  image?: string;

  @Prop({ default: 10 })
  thresholdLow!: number;

  @Prop({ default: 5 })
  thresholdCritical!: number;

  @Prop({ default: false })
  blocked!: boolean;

  @Prop({
    type: [
      {
        date: { type: Date },
        addedQuantity: { type: Number },
        type: { type: String, enum: ['add', 'remove'] },
      },
    ],
    default: [],
  })
  history!: { date: Date; addedQuantity: number; type?: 'add' | 'remove' }[];

  @Prop({ type: Types.ObjectId, ref: 'Store' })
  store!: Types.ObjectId;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
