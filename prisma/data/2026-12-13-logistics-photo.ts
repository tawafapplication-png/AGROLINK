// The company's own truck-and-warehouse photo for the "Logistics & shipping" service,
// unless an admin already set their own image.
import type { PrismaClient } from "@prisma/client";

export default async function run(db: PrismaClient) {
  await db.service.updateMany({
    where: { slug: "logistics", image: { startsWith: "https://picsum.photos/" } },
    data: { image: "/services/logistics.webp" },
  });
}
