import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsInt, IsPhoneNumber, IsString, MaxLength, MinLength } from 'class-validator';

export class RegisterDto {
    @ApiProperty({ example: 'Demo', description: 'Full name of the user' })
    @IsString() name: string;

    @ApiProperty({ example: 'demo@gmail.com', description: 'Email of the user' })
    @IsEmail() email: string;

    @ApiProperty({ example: '9111111111', description: 'Mobile no of the user', maxLength: 10 })
    @IsString() @MaxLength(10) mobileNo: string;

    @ApiProperty({ example: '123456', description: 'Password of the user', minLength: 6 })
    @IsString() @MinLength(6) password: string;
}