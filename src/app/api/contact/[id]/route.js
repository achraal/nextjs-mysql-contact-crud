import { db } from "@/lib/db";

// DELETE
export async function DELETE(req, { params }) {
  // On attend la résolution des paramètres
  const { id } = await params; 
  
  await db.execute("DELETE FROM contact WHERE id = ?", [id]);
  return Response.json({ message: "Supprimé" });
}

// PUT (UPDATE)
export async function PUT(req, { params }) {
  // On attend aussi la résolution ici
  const { id } = await params;
  const data = await req.json();

  await db.execute(
    "UPDATE contact SET nom=?, tel=?, email=? WHERE id=?",
    [data.nom, data.tel, data.email, id]
  );
  return Response.json({ message: "Modifié" });
}