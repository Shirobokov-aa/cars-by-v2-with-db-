CREATE TABLE "cars" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"slug" text NOT NULL,
	"description" text NOT NULL,
	"price" integer NOT NULL,
	"features" text[],
	"images" text[],
	"order" integer DEFAULT 0 NOT NULL,
	"year" integer NOT NULL,
	"mileage" text NOT NULL,
	"engine" text NOT NULL,
	"transmission" text NOT NULL,
	"drive" text NOT NULL,
	"body" text NOT NULL,
	"color" text NOT NULL,
	"condition" text NOT NULL,
	"documents" text NOT NULL,
	"history" text,
	"in_stock" boolean DEFAULT true,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "cars_section" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"description" text NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
