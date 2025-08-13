
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ContactForm from "./ContactForm.jsx";          
import { getContact, updateContact } from "../services/contacts";

export default function EditContact() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initial, setInitial] = useState(null);

  useEffect(() => {
    let ignore = false;
    getContact(id).then((c) => {
      if (!c || ignore) return;
      // Firestore -> UI mapping
      setInitial({
        firstName: c.firstname ?? "",
        lastName:  c.lastname  ?? "",
        email:     c.email     ?? "",
        phone:     c.phone     ?? "",
        notes:     c.message   ?? "",   
      });
    });
    return () => { ignore = true; };
  }, [id]);

  if (!initial) return <p>Loading…</p>;

  async function handleSubmit(values) {
    // UI -> Firestore mapping
    const payload = {
      firstname: values.firstName,
      lastname:  values.lastName,
      email:     values.email,
      phone:     values.phone || "",
      message:   values.notes || "",    // UI uses "notes"
    };
    await updateContact(id, payload);
    navigate(`/contact/${id}`);
  }

  return (
    <>
      <h2>Edit Contact</h2>
      <ContactForm
        initialValues={initial}
        onSubmit={handleSubmit}
        submitLabel="Save Changes"
      />
    </>
  );
}


