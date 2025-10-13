import { DataSource, DataSourceOptions } from 'typeorm';
import { config } from 'dotenv';

config();

export const dataSourceOptions: DataSourceOptions = {
  type: 'postgres',
  host: process.env.DATABASE_HOST || 'localhost',
  port: parseInt(process.env.DATABASE_PORT || '5432'),
  username: process.env.DATABASE_USER || 'scouty',
  password: process.env.DATABASE_PASSWORD || 'scouty_dev_password',
  database: process.env.DATABASE_NAME || 'scouty',
  entities: ['dist/**/*.entity{.ts,.js}'],
  migrations: ['dist/shared/infrastructure/database/migrations/*{.ts,.js}'],
  synchronize: false, // Always use migrations in production
  logging: process.env.NODE_ENV === 'development',
};

const dataSource = new DataSource(dataSourceOptions);

export default dataSource;
