import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const inventories = await prisma.inventory.findMany({
    include: {
      product: true,
      warehouse: true,
    },
  });

  const data = inventories.map((item) => ({
    productId: item.product.id,
    productName: item.product.name,
    warehouseId: item.warehouse.id,
    warehouseName: item.warehouse.name,
    availableStock:
      item.totalStock - item.reservedStock,
  }));

  return NextResponse.json(data);
}