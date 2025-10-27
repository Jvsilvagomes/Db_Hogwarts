// importar o prisma client
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Criar exportando a variável -> findAll(EncontreTodos) que vai ser o SELECT * FROM bruxos;
export const findAll = async () => {
    // SELECT * FROM bruxos;
    return await prisma.bruxo.findMany({
        orderBy: {nome : 'asc'}
    });
};

export const encontreUm = async (id) => {
    // SELECT * FROM bruxos WHERE id = 1;
    return await prisma.bruxo.findUnique({
        where: { id: Number(id) },
    });
};