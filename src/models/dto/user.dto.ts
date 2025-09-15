import { IsEmail, IsInt, IsPhoneNumber, isString, IsString, Max, Min, MinLength } from 'class-validator';
import { Transform, Type } from 'class-transformer'; // To create custom validator

export class UserDto {

    // @Transform(({ value }) => { // it accept callback fun which contains value
    //     if (value == 'Virat') return 'Kohli';
    //     return value;
    // })
    // @IsString()
    // @MinLength(3)
    // name: string;
    @IsString()
    name: string;

    @IsEmail()
    email: string;

    @IsString()
    password: string;

    // @IsPhoneNumber('IN') // 'IN' for India, or leave empty '' for any
    @IsString()
    mobileNo: string;
}