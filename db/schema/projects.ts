import {
  pgTable,
  uuid,
  varchar,
  text,
  timestamp,
  integer,
  doublePrecision,
  index,
} from "drizzle-orm/pg-core";

export const ProjectStatus = {
  CREATED: "CREATED",
  QUEUED: "QUEUED",
  UPLOADING: "UPLOADING",
  UPLOADED: "UPLOADED",
  FAILED: "FAILED",
  PROCESSING: "PROCESSING",
  COMPLETED: "COMPLETED",
} as const;

export type ProjectStatusType = keyof typeof ProjectStatus;

export const projects = pgTable(
  "projects",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    projectId: varchar("project_id", { length: 255 }).notNull().unique(),
    userId: varchar("user_id", { length: 255 }).notNull(),
    title: text("title").notNull(),
    originalFileName: text("original_file_name").notNull(),
    originalFileSize: integer("original_file_size").notNull(),
    mimeType: varchar("mime_type", { length: 128 }).notNull(),
    storageKey: text("storage_key"),
    storageBucket: varchar("storage_bucket", { length: 255 }),
    storageRegion: varchar("storage_region", { length: 100 }),
    signedUrl: text("signed_url"),
    status: varchar("status", { length: 50 }).notNull().default("CREATED"),
    progress: integer("progress").notNull().default(0),
    duration: doublePrecision("duration"),
    width: integer("width"),
    height: integer("height"),
    codec: varchar("codec", { length: 50 }),
    fps: doublePrecision("fps"),
    errorMessage: text("error_message"),
    failedAt: timestamp("failed_at", { withTimezone: true, mode: "date" }),
    createdAt: timestamp("created_at", { withTimezone: true, mode: "date" })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true, mode: "date" })
      .defaultNow()
      .notNull()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    index("projects_project_id_idx").on(table.projectId),
    index("projects_user_id_idx").on(table.userId),
    index("projects_status_idx").on(table.status),
  ]
);

export type Project = typeof projects.$inferSelect;
export type NewProject = typeof projects.$inferInsert;
