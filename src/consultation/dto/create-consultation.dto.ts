import { IsNotEmpty } from "class-validator";

export class CreateConsultationDto {
    @IsNotEmpty({ message:"Vui lòng nhập tên của bạn"})
    name:string

    @IsNotEmpty({ message: "Vui lòng nhập phone của bạn" })
    phone: string

    @IsNotEmpty({ message: "Vui lòng nhập tên công ty của bạn" })
    company: string

    @IsNotEmpty({ message: "Vui lòng nhập lời nhắn của bạn của bạn" })
    inbox: string
}
