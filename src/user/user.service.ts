import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { PrismaService } from '../prisma/prisma.service';
import { User } from '../../generated/prisma/client';
import { UpdateUserDto } from './dto/update-put-user.dto';
import { UpdatePatchUserDto } from './dto/update-patch-user.dto';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}
  async create({ email, name, password }: CreateUserDto): Promise<User> {
    return this.prisma.user.create({ data: { email, name, password } });
  }

  async getUsers() {
    return this.prisma.user.findMany();
  }

  async getUser(id: number) {
    await this.exists(id);
    return this.prisma.user.findUnique({
      where: {
        id,
      },
    });
  }

  async update(id: number, { email, name, password }: UpdateUserDto) {
    return this.prisma.user.update({
      data: {
        email,
        name,
        password,
      },
      where: {
        id,
      },
    });
  }

  async patch(id: number, { email, name, password }: UpdatePatchUserDto) {
    return this.prisma.user.update({
      data: {
        email,
        name,
        password,
      },
      where: {
        id,
      },
    });
  }

  async delete(id: number) {
    if (!(await this.getUser(id)))
      throw new NotFoundException(`O usuário ${id} não existe`);
    return this.prisma.user.delete({ where: { id } });
  }

  async exists(id: number) {
    if (
      !(await this.prisma.user.count({
        where: { id },
      }))
    ) {
      throw new NotFoundException(`o usuário ${id} não existe`);
    }
  }
}
