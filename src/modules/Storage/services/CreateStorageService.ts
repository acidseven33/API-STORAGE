import AppError from "@shared/errors/AppError";
import { AppDataSource } from "@shared/typeorm/data-source";
import { Storage } from "@modules/Storage/typeorm/entities/Storage";

interface IRequest {
  name: string;
  type: string;
  capacity_total: number;
  capacity_used: number;
  location: string;
  status: string;
}

export default class CreateStorageService {
  public async execute({
    name,
    type,
    capacity_total,
    capacity_used,
    location,
    status,
  }: IRequest): Promise<Storage> {

    const storageRepository = AppDataSource.getRepository(Storage);

    //  Verifica duplicidade
    const storageExists = await storageRepository.findOne({
      where: { name },
    });

    if (storageExists) {
      throw new AppError("Já existe um storage com esse nome.");
    }

    //  Regra de negócio (melhoria importante)
    if (capacity_used > capacity_total) {
      throw new AppError("Capacidade utilizada não pode ser maior que a total.");
    }

    //  Criação
    const storage = storageRepository.create({
      name,
      type,
      capacity_total,
      capacity_used,
      location,
      status,
    });

    await storageRepository.save(storage);

    return storage;
  }
}