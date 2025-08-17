ALTER TABLE "cars" DROP CONSTRAINT "cars_slug_unique";--> statement-breakpoint
ALTER TABLE "cars" ALTER COLUMN "order" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "cars_buy_section_items" ADD COLUMN "slug" text NOT NULL;--> statement-breakpoint
ALTER TABLE "cars" DROP COLUMN "show_on_main";