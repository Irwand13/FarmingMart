import { defineAction, z, type ActionsModule } from "@hatch/space-sdk";
import * as schema from "./schema";

export const Actions = {
  joinInterest: defineAction({
    description:
      "Records a farmer's or buyer's interest in joining FarmingMart from the landing page form (role, name, WhatsApp number, location).",
    request: z.object({
      role: z.enum(["petani", "pembeli"]),
      name: z.string().trim().min(2, "Nama wajib diisi.").max(80),
      phone: z.string().trim().min(8, "Nomor WhatsApp tidak valid.").max(20),
      location: z.string().trim().max(100).default(""),
    }),
    response: z.object({ ok: z.boolean(), role: z.enum(["petani", "pembeli"]) }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      await db.insert(schema.joinInterests).values({
        role: args.role,
        name: args.name,
        phone: args.phone,
        location: args.location,
      });
      ctx.invalidateQueries();
      return { ok: true, role: args.role };
    },
  }),
} satisfies ActionsModule;
