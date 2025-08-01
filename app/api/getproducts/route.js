import { NextResponse } from "next/server";
import { prisma } from "lib/prisma";

export async function GET() {
  try {
    const products = await prisma.$queryRaw`SELECT a.product_id, a.product_name, a.product_brand, b.owner_name FROM products a LEFT JOIN products_owners c on a.product_id = c.products_id LEFT JOIN owners b on b.id = c.owners_id`;
    
    return NextResponse.json(products);
  }
  catch (error) {
    console.error("API Error:", error); // Lihat log di terminal
    return NextResponse.json(
      { error: "Internal Server Error", detail: error.message },
      { status: 500 }
    );
  }
}