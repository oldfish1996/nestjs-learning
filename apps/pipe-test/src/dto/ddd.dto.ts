import { IsInt } from "class-validator";

export class Ddd {
  name: string;
  @IsInt()
  age: number;
  sex: boolean;
  hobbies: string[];
}
