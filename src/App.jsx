// src/App.jsx
import { NavLink, Routes, Route } from "react-router-dom";
import ContactList from "./components/ContactList.jsx";
import ContactDetails from "./components/ContactDetails.jsx";
import AddContact from "./components/AddContact.jsx";
import EditContact from "./components/EditContact.jsx";
import "./App.css";

export default function App() {
  return (
    <div className="container">
      <header>
        <h1>Contact Book</h1>
        <nav>
          <NavLink to="/" end style={{ marginRight: "0.75rem" }}>
            Contacts
          </NavLink>
          <NavLink to="/add">Add Contact</NavLink>
        </nav>
      </header>

      <main>
        <Routes>
          {/* Start view: list + search (sorted by lastname) */}
          <Route path="/" element={<ContactList />} />

          {/* Details view for a single contact */}
          <Route path="/contact/:id" element={<ContactDetails />} />

          {/* Create a new contact, then navigate to details */}
          <Route path="/add" element={<AddContact />} />

          {/* Edit existing contact, then navigate back to details */}
          <Route path="/edit/:id" element={<EditContact />} />

          {/* Fallback (optional) */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

/**404 component to keep UX friendly */
function NotFound() {
  return (
    <div className="card">
      <h2>Page not found</h2>
      <p>Try going back to the <NavLink to="/">contacts list</NavLink>.</p>
    </div>
  );
}



