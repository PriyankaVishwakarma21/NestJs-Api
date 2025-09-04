import { IsString, MinLength } from 'class-validator';
import { Transform } from 'class-transformer'; // To create custom validator
export class UserDto {

    @Transform(({ value }) => { // it accept callback fun which contains value
        if (value == 'Virat') return 'Kohli';
        return value;
    })
    @IsString()
    @MinLength(3)
    name: string;
}