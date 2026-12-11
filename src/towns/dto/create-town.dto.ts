import { IsString, Length, IsInt, IsPositive, IsNumber } from 'class-validator';
export class CreateTownDto {
    @IsString() @Length(2) name: string;
    @IsInt() @IsPositive() population: number;
    @IsNumber() @IsPositive() area: number;
}
