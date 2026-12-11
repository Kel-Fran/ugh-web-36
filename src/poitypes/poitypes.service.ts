import { Injectable } from '@nestjs/common';
import { CreatePoitypeDto } from './dto/create-poitype.dto.js';
import { UpdatePoitypeDto } from './dto/update-poitype.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class PoitypesService {
    constructor (private readonly db: PrismaService) {}
    create(createPoitypeDto: CreatePoitypeDto) {
        return this.db.pOIType.create({ data: createPoitypeDto });
    }

    findAll() {
        return this.db.pOIType.findMany();
    }

    findOne(id: number) {
        return this.db.pOIType.findUniqueOrThrow({ where: { id } });
    }

    update(id: number, updatePoitypeDto: UpdatePoitypeDto) {
        return this.db.pOIType.update({
            where: { id },
            data: updatePoitypeDto
        });
    }

    remove(id: number) {
        return this.db.pOIType.delete({ where: { id } });
    }
}
