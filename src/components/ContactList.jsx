import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { watchContacts } from "../services/contacts";

export default function ContactList() {
  const [contacts, setContacts] = useState([]);
  const [q, setQ] = useState("");

  useEffect(() => {
    const unsub = watchContacts(setContacts); // live updates
    return unsub;
  }, []);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return contacts;
    return contacts.filter(c =>
      `${c.firstname} ${c.lastname}`.toLowerCase().includes(s)
    );
  }, [q, contacts]);

  return (
    <section>
      <div className="toolbar">
        <input
          placeholder="Search by name…"
          value={q}
          onChange={(e)=>setQ(e.target.value)}
          aria-label="Search contacts"
        />
        <Link className="btn" to="/add">+ New</Link>
      </div>

      <ul className="list">
        {filtered.map(c => (
          <li key={c.id}>
            <Link to={`/contact/${c.id}`}>
              {c.lastname}, {c.firstname}
            </Link>
          </li>
        ))}
        {filtered.length === 0 && <li>No contacts found.</li>}
      </ul>
    </section>
  );
}
