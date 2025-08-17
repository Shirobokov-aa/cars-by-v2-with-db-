ALTER TABLE "credit_partners" ADD COLUMN "image_base64" text DEFAULT 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=' NOT NULL;--> statement-breakpoint
ALTER TABLE "credit_section" ADD COLUMN "image_base64" text DEFAULT 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=' NOT NULL;--> statement-breakpoint
ALTER TABLE "credit_partners" DROP COLUMN "image_url";--> statement-breakpoint
ALTER TABLE "credit_section" DROP COLUMN "image_url";