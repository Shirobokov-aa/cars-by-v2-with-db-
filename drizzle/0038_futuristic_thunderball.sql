ALTER TABLE "about_section" ADD COLUMN "image_base64" text DEFAULT 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=' NOT NULL;--> statement-breakpoint
ALTER TABLE "about_section" DROP COLUMN "image_url";--> statement-breakpoint
ALTER TABLE "about_section" DROP COLUMN "image_name";--> statement-breakpoint
ALTER TABLE "about_section" DROP COLUMN "image_size";