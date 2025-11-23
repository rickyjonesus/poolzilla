import { IsNotEmpty, IsOptional } from "class-validator";

export class UpdatePlayerRequestModel {

    @IsNotEmpty()
    public id: string;

    @IsOptional()
    public firstName?: string;

    @IsOptional()
    public lastName?: string;

    @IsOptional()
    public email?: string;

}   