CREATE TABLE "procedure_items" (
	"id" serial PRIMARY KEY NOT NULL,
	"stage" text NOT NULL,
	"icon" text NOT NULL,
	"time" text NOT NULL,
	"title" text NOT NULL,
	"description" text NOT NULL,
	"button" text,
	"order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "procedure_section" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
