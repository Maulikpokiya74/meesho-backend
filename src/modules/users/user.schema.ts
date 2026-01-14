import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class User extends Document {
  @Prop({ required: true })
  name!: string;

  @Prop({ required: true })
  password!: string;

  @Prop({
    type: [
      {
        amount: { type: Number, required: true },
        type: { type: String, enum: ['income', 'expense'], required: true },
        description: { type: String, default: '' },
        date: { type: Date, required: true },
      },
    ],
    default: [],
  })
  entries!: { amount: number; type: 'income' | 'expense'; description: string; date: Date }[];

  @Prop({ type: Types.ObjectId, ref: 'Store' })
  store!: Types.ObjectId;
}

export const UserSchema = SchemaFactory.createForClass(User);
// Unique constraint: user name per store
UserSchema.index({ store: 1, name: 1 }, { unique: true });
