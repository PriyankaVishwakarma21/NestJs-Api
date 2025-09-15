import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import * as bcrypt from 'bcrypt';

export type UserDocument = User & Document;

export enum Role {
    USER = 'USER',
    ADMIN = 'ADMIN'
}

@Schema({ timestamps: true })
export class User extends Document {

    @Prop({ required: true })
    name: string;

    @Prop({ required: true, unique: true })
    email: string;

    @Prop({ required: true })
    password: string; // hashed

    @Prop({ required: true })
    mobileNo: string;

    @Prop({ default: Role.USER, enum: Role })
    role: Role;
}

export const UserSchema = SchemaFactory.createForClass(User);

// hash password before save
UserSchema.pre<UserDocument>('save', async function (next) {
    if (!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

