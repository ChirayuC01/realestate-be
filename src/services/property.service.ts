import prisma from "../config/db";

const getAll = async () => {
    return prisma.property.findMany({ include: { images: true } });
};

const getBySlug = async (slug: string) => {
    return prisma.property.findUnique({
        where: { slug },
        include: { images: true },
    });
};

const create = async (data: any) => {
    return prisma.property.create({ data });
};

export default { getAll, getBySlug, create };
