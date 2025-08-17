ALTER TABLE "team_members" ALTER COLUMN "order" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "team_members" ADD COLUMN "image_base64" text DEFAULT 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=' NOT NULL;--> statement-breakpoint
ALTER TABLE "team_members" DROP COLUMN "image_url";--> statement-breakpoint
ALTER TABLE "team_members" DROP COLUMN "image_name";--> statement-breakpoint
ALTER TABLE "team_members" DROP COLUMN "image_size";