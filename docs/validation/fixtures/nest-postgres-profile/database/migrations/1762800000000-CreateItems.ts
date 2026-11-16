import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateItems1762800000000 implements MigrationInterface {
  name = 'CreateItems1762800000000';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "items" (
        "id" SERIAL NOT NULL,
        "name" character varying(80) NOT NULL,
        "quantity" integer,
        "status" character varying(16) NOT NULL,
        CONSTRAINT "PK_items_id" PRIMARY KEY ("id"),
        CONSTRAINT "CHK_items_quantity" CHECK ("quantity" IS NULL OR ("quantity" >= 0 AND "quantity" <= 999)),
        CONSTRAINT "CHK_items_status" CHECK ("status" IN ('available', 'maintenance'))
      )
    `);
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE "items"');
  }
}
