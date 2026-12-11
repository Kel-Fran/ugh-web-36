import { IsString, Length, IsNumber, Min, Max } from 'class-validator';
export class CreatePoisDto {
    @IsString() @Length(3) name: string;
    @IsNumber() @Min(-90) @Max(90) latitude: number;
    @IsNumber() @Min(-180) @Max(180) longitude: number;
    typeId: number;
    inTownId: number;
}
