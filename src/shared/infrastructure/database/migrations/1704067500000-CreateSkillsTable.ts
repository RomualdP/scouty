import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
} from 'typeorm';

export class CreateSkillsTable1704067500000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'skills',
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
            name: 'name',
            type: 'varchar',
            length: '100',
            isNullable: false,
          },
          {
            name: 'endorsement_count',
            type: 'integer',
            isNullable: true,
          },
          {
            name: 'is_manually_added',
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
      'skills',
      new TableForeignKey({
        columnNames: ['profile_id'],
        referencedColumnNames: ['id'],
        referencedTableName: 'user_profiles',
        onDelete: 'CASCADE',
        name: 'fk_skills_profile',
      }),
    );

    // Index sur profile_id pour améliorer les performances
    await queryRunner.query(
      `CREATE INDEX "idx_skills_profile_id" ON "skills" ("profile_id")`,
    );

    // Index sur name pour rechercher des compétences spécifiques
    await queryRunner.query(
      `CREATE INDEX "idx_skills_name" ON "skills" ("name")`,
    );

    // Index unique sur profile_id + name pour éviter les doublons
    await queryRunner.query(
      `CREATE UNIQUE INDEX "idx_skills_profile_name" ON "skills" ("profile_id", "name")`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX "idx_skills_profile_name"`);
    await queryRunner.query(`DROP INDEX "idx_skills_name"`);
    await queryRunner.query(`DROP INDEX "idx_skills_profile_id"`);
    await queryRunner.dropForeignKey('skills', 'fk_skills_profile');
    await queryRunner.dropTable('skills');
  }
}
