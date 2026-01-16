import { IsEmail, IsNotEmpty, IsNumber, IsString, ValidateNested } from "class-validator";
import { Type } from "class-transformer";

class LocationDto {
    @IsString()
    @IsNotEmpty()
    city: string;

    @IsNumber()
    lat: number;

    @IsNumber()
    lng: number;
}

export class RegisterPlayerRequestModel {
    @IsNotEmpty()
    public firstName: string;

    @IsNotEmpty()
    public lastName: string;

    @IsEmail()
    public email: string;

    @ValidateNested()
    @Type(() => LocationDto)
    public location: LocationDto;
}   