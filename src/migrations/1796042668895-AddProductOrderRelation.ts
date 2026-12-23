import { MigrationInterface, QueryRunner } from "typeorm";

export class AddProductOrderRelation1796042668895 implements MigrationInterface {
    name = 'AddProductOrderRelation1796042668895'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "orders" ADD "productEntityId" integer`);
        await queryRunner.query(`ALTER TABLE "orders" ADD CONSTRAINT "FK_f5e1a755ac84520243320ed8ae2" FOREIGN KEY ("productEntityId") REFERENCES "products"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "orders" DROP CONSTRAINT "FK_f5e1a755ac84520243320ed8ae2"`);
        await queryRunner.query(`ALTER TABLE "orders" DROP COLUMN "productEntityId"`);
    }

}
