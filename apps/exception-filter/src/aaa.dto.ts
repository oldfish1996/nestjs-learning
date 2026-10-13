import { IsString, IsNumber, IsNotEmpty } from "class-validator";

export class AaaDto {
  @IsNotEmpty({ message: "aaa不能为空" })
  @IsString({ message: "aaa必须是字符串" })
  aaa: string;

  @IsNotEmpty({ message: "bbb不能为空" })
  @IsNumber({}, { message: "bbb必须是数字" })
  bbb: number;
}
