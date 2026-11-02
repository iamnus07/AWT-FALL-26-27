import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

import { User } from "./entities/user.entity";
import { CreateUserDto, UpdateUserDto } from "./dto/user.dto";

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async register(dto: CreateUserDto) {
    const existingUser = await this.userRepository.findOne({
      where: { email: dto.email },
    });

    if (existingUser) {
      throw new ConflictException("Email is already registered");
    }

    const user = this.userRepository.create({
      fullName: dto.fullName,
      email: dto.email,
      password: dto.password,
      age: dto.age,
      phone: dto.phone,
      accountType: dto.accountType,
      address: dto.address,
    });

    const savedUser = await this.userRepository.save(user);

    return {
      message: "User registered successfully",
      fullName: savedUser.fullName,
      email: savedUser.email,
      age: savedUser.age,
      accountType: savedUser.accountType,
    };
  }

  async getUsers() {
    return await this.userRepository.find({
      select: {
        id: true,
        fullName: true,
        email: true,
        age: true,
        phone: true,
        accountType: true,
        address: true,
        createdAt: true,
      },
    });
  }

  async getUserById(id: string) {
    const user = await this.userRepository.findOne({
      where: { id },
      select: {
        id: true,
        fullName: true,
        email: true,
        age: true,
        phone: true,
        accountType: true,
        address: true,
        createdAt: true,
      },
    });

    if (!user) {
      throw new NotFoundException("User with ID not found");
    }

    return user;
  }

  async updateUser(id: string, dto: UpdateUserDto) {
    const user = await this.userRepository.findOne({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException("User with ID not found");
    }

    Object.assign(user, dto);

    const updated = await this.userRepository.save(user);

    return {
      message: "User updated successfully",
      fullName: updated.fullName,
      email: updated.email,
      age: updated.age,
      accountType: updated.accountType,
    };
  }

  async deleteUser(id: string) {
    const user = await this.userRepository.findOne({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException("User with ID not found");
    }

    await this.userRepository.delete({ id });

    return {
      message: "User deleted successfully",
    };
  }
}
