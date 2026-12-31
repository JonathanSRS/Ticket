import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Put,
  Patch,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-put-user.dto';
import { UpdatePatchUserDto } from './dto/update-patch-user.dto';
import { UserService } from './user.service';
import { User } from '../../generated/prisma/client';
import { ParamId } from '../decorators/param-id.decorator';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  async create(@Body() body: CreateUserDto): Promise<User> {
    return this.userService.create(body);
  }

  @Get()
  async list() {
    return this.userService.getUsers();
  }

  @Get(':id')
  async readOne(@Param() params: { id: string }) {
    return this.userService.getUser(parseInt(params.id));
  }

  @Put(':id')
  async update(
    @Body() body: UpdateUserDto,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.userService.update(id, body);
  }

  @Patch(':id')
  async updatePatch(@Body() body: UpdatePatchUserDto, @ParamId() id: number) {
    return this.userService.patch(id, body);
  }

  @Delete(':id')
  async(@Param('id', ParseIntPipe) id: number) {
    return this.userService.delete(id);
  }
}
