CREATE TABLE "regions_content" (
	"id" serial PRIMARY KEY NOT NULL,
	"region_id" integer NOT NULL,
	"type" text NOT NULL,
	"content" text NOT NULL,
	"style" text,
	"order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
ALTER TABLE "regions" ADD COLUMN "image_url" text DEFAULT '/img/image-banner-new.png' NOT NULL;--> statement-breakpoint
ALTER TABLE "regions" ADD COLUMN "image_name" text;--> statement-breakpoint
ALTER TABLE "regions" ADD COLUMN "image_size" text;--> statement-breakpoint
ALTER TABLE "regions_content" ADD CONSTRAINT "regions_content_region_id_regions_id_fk" FOREIGN KEY ("region_id") REFERENCES "public"."regions"("id") ON DELETE cascade ON UPDATE no action;
