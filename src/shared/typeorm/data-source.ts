import "reflect-metadata";
import { Storage } from "src/modules/Storage/typeorm/entities/Storage";
import { DataSource } from "typeorm";
import path from "path";
export const AppDataSource = new DataSource({
 type: "postgres",
 host: "localhost", // se Node está fora do Docker
 port: 5433,
 username: "postgres",
 password: "docker",
 database: "postgres",
 synchronize: false, // sempre false em produção/migrations
 logging: true,
 entities: [Storage],
 migrations: [path.join(__dirname, "migrations", "*.ts")],
});