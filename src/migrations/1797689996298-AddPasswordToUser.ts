import { MigrationInterface, QueryRunner } from "typeorm";

export class AddPasswordToUser1797689996298 implements MigrationInterface {
    name = 'AddPasswordToUser1797689996298'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" ADD "password" character varying`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "password"`);
    }

}
