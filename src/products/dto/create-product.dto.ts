import { IsArray, IsMongoId, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateProductDto {
    @IsNotEmpty({ message: "name không được để trống" })
    name: string;


    @IsNotEmpty({ message: "mainText không được để trống" })
    mainText: string;

    @IsNotEmpty({ message: "desc không được để trống" })
    desc: string;

    @IsNotEmpty({ message: "image không được để trống" })
    image: string;

    @IsNotEmpty({ message: "quantity không được để trống" })
    @IsMongoId({ each: true, message:"category là monggo object id"})
    category: string;
    
}
