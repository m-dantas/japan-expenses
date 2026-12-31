CREATE SCHEMA IF NOT EXISTS  "japan_expenses";

--> statement-breakpoint
CREATE TABLE "japan_expenses"."categories" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"name" varchar(60) NOT NULL,
	"is_fixed_cost" boolean DEFAULT false NOT NULL,
	"user_id" uuid NOT NULL,
	CONSTRAINT "categories_user_id_name_unique" UNIQUE("user_id","name")
);
--> statement-breakpoint
ALTER TABLE "japan_expenses"."categories" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "japan_expenses"."categories" ADD CONSTRAINT "categories_user_id_users_id_fkey" FOREIGN KEY ("user_id") REFERENCES "auth"."users"("id") ON DELETE CASCADE;--> statement-breakpoint
CREATE POLICY "categories_owner" ON "japan_expenses"."categories" AS PERMISSIVE FOR ALL TO "authenticated" USING ("japan_expenses"."categories"."user_id" = (select auth.uid())) WITH CHECK ("japan_expenses"."categories"."user_id" = (select auth.uid()));