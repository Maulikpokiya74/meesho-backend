import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Store extends Document {
  @Prop({ required: true, unique: true })
  name!: string;

  @Prop({ required: true })
  password!: string; // hashed
}

export const StoreSchema = SchemaFactory.createForClass(Store);
