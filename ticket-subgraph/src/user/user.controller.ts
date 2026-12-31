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
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  UseGuards,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-put-user.dto';
import { UpdatePatchUserDto } from './dto/update-patch-user.dto';
import { UserService } from './user.service';
import { User } from '../../generated/prisma/client';
import { ParamId } from '../decorators/param-id.decorator';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { SkipThrottle, ThrottlerGuard } from '@nestjs/throttler';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @SkipThrottle() // não considerar throttle aqui
  @Post()
  async create(@Body() body: CreateUserDto): Promise<User> {
    return this.userService.create(body);
  }

  @Get()
  async list() {
    return this.userService.getUsers();
  }
  // @UseGuards(ThrottlerGuard) usar throttler somente aqui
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
