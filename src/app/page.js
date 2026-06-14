"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState({ nom: "", tel: "", email: "" });
  const [editId, setEditId] = useState(null); // Pour suivre le contact à modifier 

  const loadData = async () => {
    const res = await fetch("/api/contact"); 
    const data = await res.json(); 
    setContacts(data); 
  };

  useEffect(() => {
    loadData(); 
  }, []);

  const handleSubmit = async () => {
    if (editId) {
      // Logique pour la modification (PUT) 
      await fetch(`/api/contact/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setEditId(null);
    } else {
      // Logique pour l'ajout (POST) 
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }

    setForm({ nom: "", tel: "", email: "" }); 
    loadData(); 
  };

  // Remplit le formulaire avec les données existantes pour modification
  const prepareEdit = (contact) => {
    setForm({ nom: contact.nom, tel: contact.tel, email: contact.email });
    setEditId(contact.id);
  };

  const deleteContact = async (id) => {
    await fetch(`/api/contact/${id}`, { method: "DELETE" }); 
    loadData(); 
  };

  return (
    <div>
      <h2>Gestion Contacts</h2>
      {/* Formulaire */}
      <input placeholder="Nom" className="form-control mb-2"
        value={form.nom}
        onChange={(e) => setForm({ ...form, nom: e.target.value })}
      />
      <input placeholder="Tel" className="form-control mb-2"
        value={form.tel}
        onChange={(e) => setForm({ ...form, tel: e.target.value })} 
      />
      <input placeholder="Email" className="form-control mb-2"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })} 
      />

      <button className={`btn ${editId ? 'btn-warning' : 'btn-primary'}`} onClick={handleSubmit}>
        {editId ? "Modifier" : "Ajouter"} 
      </button>
      
      {editId && <button className="btn btn-secondary ms-2" onClick={() => {setEditId(null); setForm({nom:"", tel:"", email:""})}}>Annuler</button>}

      <hr />

      {/* Tableau des contacts */}
      <table className="table">
        <thead>
          <tr>
            <th>Nom</th><th>Tel</th><th>Email</th><th>Actions</th> 
          </tr>
        </thead>
        <tbody>
          {contacts.map((c) => (
            <tr key={c.id}>
              <td>{c.nom}</td> 
              <td>{c.tel}</td> 
              <td>{c.email}</td> 
              <td>
                <button className="btn btn-info btn-sm me-2" onClick={() => prepareEdit(c)}>
                  Modifier
                </button>
                <button className="btn btn-danger btn-sm" onClick={() => deleteContact(c.id)}>
                  Supprimer 
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}