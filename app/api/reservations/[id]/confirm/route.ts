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

  if (new Date() > reservation.expiresAt) {
    return NextResponse.json(
      { error: "Reservation expired" },
      { status: 410 }
    );
  }

  await prisma.reservation.update({
    where: {
      id: Number(id),
    },
    data: {
      status: "CONFIRMED",
    },
  });

  return NextResponse.json({
    success: true,
  });
}