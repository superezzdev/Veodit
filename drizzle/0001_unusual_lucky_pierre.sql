CREATE TABLE "projects" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"project_id" varchar(255) NOT NULL,
	"user_id" varchar(255) NOT NULL,
	"title" text NOT NULL,
	"original_file_name" text NOT NULL,
	"original_file_size" integer NOT NULL,
	"mime_type" varchar(128) NOT NULL,
	"storage_key" text,
	"storage_bucket" varchar(255),
	"storage_region" varchar(100),
	"signed_url" text,
	"status" varchar(50) DEFAULT 'CREATED' NOT NULL,
	"progress" integer DEFAULT 0 NOT NULL,
	"duration" double precision,
	"width" integer,
	"height" integer,
	"codec" varchar(50),
	"fps" double precision,
	"error_message" text,
	"failed_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "projects_project_id_unique" UNIQUE("project_id")
);
--> statement-breakpoint
CREATE INDEX "projects_project_id_idx" ON "projects" USING btree ("project_id");--> statement-breakpoint
CREATE INDEX "projects_user_id_idx" ON "projects" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "projects_status_idx" ON "projects" USING btree ("status");