import { IsMongoId, IsNotEmpty } from "class-validator";

export class CreateNewspostDto {
    @IsNotEmpty({ message:"name không được để trống"})
    name: string;

    @IsNotEmpty({ message: "name không được để trống" })
    mainText: string;

    @IsNotEmpty({ message: "menu không được để trống" })
    @IsMongoId({ each: true, message:"menu là monggo object id"})
    menu: string;


    @IsNotEmpty({ message: "image không được để trống" })
    image:string
}
