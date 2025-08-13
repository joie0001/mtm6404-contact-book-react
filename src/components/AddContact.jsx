
// src/components/AddContact.jsx
import { useNavigate } from "react-router-dom";
import ContactForm from "./ContactForm.jsx";         
import { addContact } from "../services/contacts";

export default function AddContact() {
  const navigate = useNavigate();

  async function handleSubmit(values) {
    // map UI -> Firestore field names
    const payload = {
      firstname: values.firstName,
      lastname:  values.lastName,
      email:     values.email,
      phone:     values.phone || "",
      message:   values.notes || "",    
    };

    const id = await addContact(payload);
    navigate(`/contact/${id}`);
  }

  return (
    <>
      <h2>New Contact</h2>
      <ContactForm
        initialValues={{ firstName: "", lastName: "", email: "", phone: "", notes: "" }}  // <-- notes, not message
        onSubmit={handleSubmit}
        submitLabel="Create"
      />
    </>
  );
}


