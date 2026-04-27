import AppError from "@shared/errors/AppError";
import { AppDataSource } from "@shared/typeorm/data-source";
import { Storage } from "@modules/Storage/typeorm/entities/Storage";

interface IRequest {
  id: string;
  name: string;
  type: string;
  capacity_total: number;
  capacity_used: number;
  location: string;
  status: string;
}

export default class UpdateStorageService {
  public async execute({
    id,
    name,
    type,
    capacity_total,
    capacity_used,
    location,
    status,
  }: IRequest): Promise<Storage> {

    const storageRepository = AppDataSource.getRepository(Storage);

    const storage = await storageRepository.findOneBy({ id });

    if (!storage) {
      throw new AppError("Storage not found.");
    }

    //  Verifica duplicidade de nome
    const storageExists = await storageRepository.findOne({
      where: { name },
    });

    if (storageExists && storageExists.id !== id) {
      throw new AppError("Já existe um storage com esse nome.");
    }

    //  Regra de negócio
    if (capacity_used > capacity_total) {
      throw new AppError("Capacidade utilizada não pode ser maior que a total.");
    }

    //  Atualização controlada
    storage.name = name;
    storage.type = type;
    storage.capacity_total = capacity_total;
    storage.capacity_used = capacity_used;
    storage.location = location;
    storage.status = status;

    await storageRepository.save(storage);

    return storage;
  }
}