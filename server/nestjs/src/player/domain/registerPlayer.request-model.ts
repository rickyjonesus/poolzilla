import { IsEmail, IsNotEmpty } from "class-validator";

export class RegisterPlayerRequestModel {
    @IsNotEmpty()
    public firstName: string;

    @IsNotEmpty()
    public lastName: string;

    @IsEmail()
    public email: string;
}   