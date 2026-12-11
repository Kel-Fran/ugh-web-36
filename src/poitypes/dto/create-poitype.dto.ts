import { IsString, Length } from 'class-validator';
export class CreatePoitypeDto {
    @IsString() @Length(2) type: string;
}
