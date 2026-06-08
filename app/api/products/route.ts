import { getLoanProducts } from "@/lib/website-content";

export const dynamic = "force-dynamic";

export async function GET() {
  const products = await getLoanProducts();
  return Response.json(
    products.map(({ id, name, helper, maxAmount, turnaround }) => ({
      id,
      name,
      helper,
      maxAmount,
      turnaround
    }))
  );
}
