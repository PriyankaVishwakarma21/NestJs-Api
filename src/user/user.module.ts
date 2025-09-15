import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from 'src/models/user.model';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from 'src/auth/jwt-strategy';


@Module({
    imports: [
        MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
        PassportModule.register({ defaultStrategy: 'jwt' }),
        JwtModule.registerAsync({
            useFactory: () => {
                return {
                    secret: `${process.env.JWT_SECRET}`,
                    signOptions: {
                        expiresIn: `${process.env.JWT_EXPIRES}`,
                    },
                };
            },
        }),
    ],
    controllers: [UserController],
    providers: [UserService,JwtStrategy],
    exports:[JwtStrategy]
})
export class UserModule { }
