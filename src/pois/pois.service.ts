import { Injectable } from '@nestjs/common';
import { CreatePoisDto } from './dto/create-pois.dto.js';
import { UpdatePoisDto } from './dto/update-pois.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class PoisService {
    constructor (private readonly db: PrismaService) {}
    create(createPoisDto: CreatePoisDto) {
        return this.db.pOI.create({ data: createPoisDto });
    }

    findAll() {
        return this.db.pOI.findMany({ include: { type: true } });
    }

    findOne(id: number) {
        return this.db.pOI.findUniqueOrThrow({
            where: { id },
            include: { type: true }
        });
    }

    update(id: number, updatePoisDto: UpdatePoisDto) {
        return this.db.pOI.update({
            where: { id },
            data: updatePoisDto
        });
    }

    remove(id: number) {
        return this.db.pOI.delete({ where: { id } })
    }

    favorite(id: number, userId: number) {
        return this.db.pOI.update({
            where: { id },
            data: {
                likedBy: {
                    connect: { id: userId }
                }
            }
        });
    }
}
