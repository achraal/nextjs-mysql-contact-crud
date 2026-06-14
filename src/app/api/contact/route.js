import { db } from "@/lib/db";
// GET
export async function GET() {
  const [rows] = await db.execute("SELECT * FROM contact");
  return Response.json(rows);
}

// POST
export async function POST(req) {
  const data = await req.json();

  await db.execute(
    "INSERT INTO contact (nom, tel, email) VALUES (?, ?, ?)",
    [data.nom, data.tel, data.email]
  );

  return Response.json({ message: "Ajouté" });
}
