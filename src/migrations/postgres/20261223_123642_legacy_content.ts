import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "posts" ADD COLUMN "thumbnail_id" integer;
  ALTER TABLE "posts" ADD COLUMN "legacy_path" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_thumbnail_id" integer;
  ALTER TABLE "_posts_v" ADD COLUMN "version_legacy_path" varchar;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_thumbnail_id_media_id_fk" FOREIGN KEY ("thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_thumbnail_id_media_id_fk" FOREIGN KEY ("version_thumbnail_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "posts_thumbnail_idx" ON "posts" USING btree ("thumbnail_id");
  CREATE UNIQUE INDEX "posts_legacy_path_idx" ON "posts" USING btree ("legacy_path");
  CREATE INDEX "_posts_v_version_version_thumbnail_idx" ON "_posts_v" USING btree ("version_thumbnail_id");
  CREATE INDEX "_posts_v_version_version_legacy_path_idx" ON "_posts_v" USING btree ("version_legacy_path");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "posts" DROP CONSTRAINT "posts_thumbnail_id_media_id_fk";
  
  ALTER TABLE "_posts_v" DROP CONSTRAINT "_posts_v_version_thumbnail_id_media_id_fk";
  
  DROP INDEX "posts_thumbnail_idx";
  DROP INDEX "posts_legacy_path_idx";
  DROP INDEX "_posts_v_version_version_thumbnail_idx";
  DROP INDEX "_posts_v_version_version_legacy_path_idx";
  ALTER TABLE "posts" DROP COLUMN "thumbnail_id";
  ALTER TABLE "posts" DROP COLUMN "legacy_path";
  ALTER TABLE "_posts_v" DROP COLUMN "version_thumbnail_id";
  ALTER TABLE "_posts_v" DROP COLUMN "version_legacy_path";`)
}
