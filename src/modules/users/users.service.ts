import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.users.findMany({ include: { orders: true } });
  }

  findOne(id: number) {
    return this.prisma.users.findUnique({ where: { id }, include: { orders: true } });
  }

  create(data: { name: string; email: string }) {
    return this.prisma.users.create({ data });
  }

  update(id: number, data: { name?: string; email?: string }) {
    return this.prisma.users.update({ where: { id }, data });
  }

  remove(id: number) {
    return this.prisma.user.delete({ where: { id } });
  }
}