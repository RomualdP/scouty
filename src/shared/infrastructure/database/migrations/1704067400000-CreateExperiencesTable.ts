import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
} from 'typeorm';

export class CreateExperiencesTable1704067400000
  implements MigrationInterface
{
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'experiences',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            generationStrategy: 'uuid',
            default: 'uuid_generate_v4()',
          },
          {
            name: 'profile_id',
            type: 'uuid',
            isNullable: false,
          },
          {
            name: 'title',
            type: 'varchar',
            length: '255',
            isNullable: false,
          },
          {
            name: 'company',
            type: 'varchar',
            length: '255',
            isNullable: false,
          },
          {
            name: 'start_date',
            type: 'date',
            isNullable: false,
          },
          {
            name: 'end_date',
            type: 'date',
            isNullable: true,
          },
          {
            name: 'description',
            type: 'text',
            isNullable: true,
          },
          {
            name: 'is_current',
            type: 'boolean',
            default: false,
            isNullable: false,
          },
          {
            name: 'created_at',
            type: 'timestamp',
            default: 'now()',
            isNullable: false,
          },
          {
            name: 'updated_at',
            type: 'timestamp',
            default: 'now()',
            isNullable: false,
          },
        ],
      }),
      true,
    );

    // Clé étrangère vers user_profiles
    await queryRunner.createForeignKey(
      'experiences',
      new TableForeignKey({
        columnNames: ['profile_id'],
        referencedColumnNames: ['id'],
        referencedTableName: 'user_profiles',
        onDelete: 'CASCADE',
        name: 'fk_experiences_profile',
      }),
    );

    // Index sur profile_id pour améliorer les performances
    await queryRunner.query(
      `CREATE INDEX "idx_experiences_profile_id" ON "experiences" ("profile_id")`,
    );

    // Index sur is_current pour filtrer les expériences actuelles
    await queryRunner.query(
      `CREATE INDEX "idx_experiences_is_current" ON "experiences" ("is_current")`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX "idx_experiences_is_current"`);
    await queryRunner.query(`DROP INDEX "idx_experiences_profile_id"`);
    await queryRunner.dropForeignKey('experiences', 'fk_experiences_profile');
    await queryRunner.dropTable('experiences');
  }
}
