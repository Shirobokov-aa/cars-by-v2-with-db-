ALTER TABLE "testimonials" ADD COLUMN "image_base64" text DEFAULT 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=' NOT NULL;--> statement-breakpoint
ALTER TABLE "testimonials" DROP COLUMN "image_url";--> statement-breakpoint
ALTER TABLE "testimonials" DROP COLUMN "image_name";--> statement-breakpoint
ALTER TABLE "testimonials" DROP COLUMN "image_size";