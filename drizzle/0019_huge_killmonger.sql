CREATE TABLE "about_content" (
	"id" serial PRIMARY KEY NOT NULL,
	"type" text NOT NULL,
	"content" text NOT NULL,
	"style" text,
	"order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "about_features" (
	"id" serial PRIMARY KEY NOT NULL,
	"content" text NOT NULL,
	"order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
ALTER TABLE "about_section" ADD COLUMN "image_url" text NOT NULL;--> statement-breakpoint
ALTER TABLE "about_section" ADD COLUMN "image_name" text;--> statement-breakpoint
ALTER TABLE "about_section" ADD COLUMN "image_size" text;