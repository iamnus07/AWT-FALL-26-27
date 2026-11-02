import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from "@nestjs/common";

import { CreateUserDto, UpdateUserDto } from "./dto/user.dto";
import { UserService } from "./user.service";

@Controller("users")
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post("register")
  register(@Body() dto: CreateUserDto) {
    return this.userService.register(dto);
  }

  @Post()
  createUser(@Body() dto: CreateUserDto) {
    return this.userService.register(dto);
  }

  @Get()
  getUsers() {
    return this.userService.getUsers();
  }

  @Get(":id")
  getUserById(@Param("id") id: string) {
    return this.userService.getUserById(id);
  }

  @Patch(":id")
  updateUser(@Param("id") id: string, @Body() dto: UpdateUserDto) {
    return this.userService.updateUser(id, dto);
  }

  @Delete(":id")
  deleteUser(@Param("id") id: string) {
    return this.userService.deleteUser(id);
  }
}
