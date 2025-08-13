
// src/components/ContactDetails.jsx
import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getContact, deleteContact } from "../services/contacts";

export default function ContactDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [c, setC] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let ignore = false;
    getContact(id).then((doc) => {
      if (ignore) return;
      if (!doc) {
        setNotFound(true);
        return;
      }
      setC(doc);
    });
    return () => { ignore = true; };
  }, [id]);

  if (notFound) {
    return (
      <article className="card">
        <h2>Contact not found</h2>
        <Link className="btn" to="/">Back to list</Link>
      </article>
    );
  }

  if (!c) return <p>Loading…</p>;

  async function handleDelete() {
    if (confirm(`Delete ${c.firstname} ${c.lastname}?`)) {
      await deleteContact(id);
      navigate("/");
    }
  }

  return (
    <article className="card">
      <h2>{c.firstname} {c.lastname}</h2>
      <p><strong>Email:</strong> <a href={`mailto:${c.email}`}>{c.email}</a></p>
      {c.phone && <p><strong>Phone:</strong> {c.phone}</p>}
      {c.message && <p><strong>Notes:</strong> {c.message}</p>}
      <div className="actions">
        <Link className="btn" to={`/edit/${id}`}>Edit</Link>
        <button className="btn danger" onClick={handleDelete}>Delete</button>
        <Link className="btn ghost" to="/">Back</Link>
      </div>
    </article>
  );
}

