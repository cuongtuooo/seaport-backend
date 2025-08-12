import { IsNotEmpty } from "class-validator";

export class CreateMenuDto {
    @IsNotEmpty({
        message: "name không được để trống"
    })
    name: string;
}
