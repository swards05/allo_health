import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const reservation = await prisma.reservation.findUnique({
    where: {
      id: Number(id),
    },
  });

  if (!reservation) {
    return NextResponse.json(
      { error: "Reservation not found" },
      { status: 404 }
    );
  }

  if (reservation.status !== "PENDING") {
    return NextResponse.json(
      { error: "Already processed" },
      { status: 400 }
    );
  }

  const inventory = await prisma.inventory.findFirst({
    where: {
      productId: reservation.productId,
      warehouseId: reservation.warehouseId,
    },
  });

  if (inventory) {
    await prisma.inventory.update({
      where: {
        id: inventory.id,
      },
      data: {
        reservedStock:
          inventory.reservedStock - reservation.quantity,
      },
    });
  }

  await prisma.reservation.update({
    where: {
      id: reservation.id,
    },
    data: {
      status: "RELEASED",
    },
  });

  return NextResponse.json({
    success: true,
  });
}