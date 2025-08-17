ALTER TABLE "cars" ALTER COLUMN "order" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "cars" ADD COLUMN "show_on_main" boolean DEFAULT false;--> statement-breakpoint
ALTER TABLE "cars" ADD CONSTRAINT "cars_slug_unique" UNIQUE("slug");