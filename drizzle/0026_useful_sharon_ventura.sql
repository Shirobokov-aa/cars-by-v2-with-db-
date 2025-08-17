ALTER TABLE "buyout_options" ALTER COLUMN "image_url" SET DEFAULT '/placeholder.jpg';--> statement-breakpoint
ALTER TABLE "hero_section" ADD COLUMN "image_base64" text DEFAULT '/placeholder.jpg' NOT NULL;--> statement-breakpoint
ALTER TABLE "hero_section" DROP COLUMN "image_url";--> statement-breakpoint
ALTER TABLE "hero_section" DROP COLUMN "image_name";--> statement-breakpoint
ALTER TABLE "hero_section" DROP COLUMN "image_size";