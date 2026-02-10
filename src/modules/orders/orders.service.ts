import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class OrdersService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.order.findMany({
      include: { user: true }, 
    });
  }

  async findOne(id: number) {
    return this.prisma.order.findUnique({
      where: { id },
      include: { user: true },
    });
  }

  async create(data: {
    product: string;
    amount: number;
    price: number;
    userId: number;
  }) {
    return this.prisma.order.create({ data });
  }

  async update(
    id: number,
    data: { product?: string; amount?: number; price?: number },
  ) {
    return this.prisma.order.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    return this.prisma.order.delete({
      where: { id },
    });
  }
}