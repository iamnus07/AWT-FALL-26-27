import { Type } from "class-transformer";
import {
  IsEmail,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  Max,
  Min,
  MinLength,
} from "class-validator";

export class CreateUserDto {
  @IsNotEmpty({ message: "fullName is required" })
  @IsString({ message: "fullName must be a string" })
  @MinLength(3, { message: "fullName must be at least 3 characters long" })
  fullName!: string;

  @IsNotEmpty({ message: "email is required" })
  @IsEmail({}, { message: "email must be a valid email address" })
  email!: string;

  @IsNotEmpty({ message: "password is required" })
  @IsString({ message: "password must be a string" })
  @MinLength(8, { message: "password must be at least 8 characters long" })
  @Matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()_+=\-~`|<>,./?:;"'{}\[\]]).{8,}$/,
    {
      message:
        "password must contain at least 8 characters, including uppercase, lowercase, number, and special character",
    },
  )
  password!: string;

  @Type(() => Number)
  @IsNotEmpty({ message: "age is required" })
  @IsInt({ message: "age must be an integer" })
  @Min(18, { message: "age must be at least 18" })
  @Max(60, { message: "age must not exceed 60" })
  age!: number;

  @IsNotEmpty({ message: "phone is required" })
  @IsString({ message: "phone must be a string" })
  @Matches(/^01\d{9}$/, {
    message: "phone must be a string of exactly 11 digits beginning with 01",
  })
  phone!: string;

  @IsNotEmpty({ message: "accountType is required" })
  @IsIn(["student", "teacher"], {
    message: 'accountType must be either "student" or "teacher"',
  })
  accountType!: "student" | "teacher";

  @IsOptional()
  @IsString({ message: "address must be a string" })
  @MinLength(10, { message: "address must be at least 10 characters long" })
  address?: string;
}

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  @MinLength(3)
  fullName?: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  @MinLength(8)
  @Matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()_+=\-~`|<>,./?:;"'{}\[\]]).{8,}$/,
  )
  password?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(18)
  @Max(60)
  age?: number;

  @IsOptional()
  @IsString()
  @Matches(/^01\d{9}$/)
  phone?: string;

  @IsOptional()
  @IsIn(["student", "teacher"])
  accountType?: "student" | "teacher";

  @IsOptional()
  @IsString()
  @MinLength(10)
  address?: string;
}
