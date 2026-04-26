import { prisma } from "../../database/prisma";
import { CategoryDto, CreateCategoryDto } from "./categories.types";

export const categoriesService = {
  getAll: async (): Promise<CategoryDto[]> => {
    return await prisma.category.findMany();
  },

  create: async (payload: CreateCategoryDto): Promise<CategoryDto> => {
    return await prisma.category.create({
      data: { name: payload.name },
    });
  },
};