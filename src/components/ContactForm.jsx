
import { useEffect, useState } from "react";

export default function ContactForm({ initialValues, onSubmit, submitLabel }) {
  const [values, setValues] = useState(initialValues);

  // keep state in sync if initialValues arrive later (Edit view)
  useEffect(() => {
    setValues(initialValues);
  }, [initialValues]);

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }));

  return (
    <form
      className="form"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(values);
      }}
    >
      <label>
        First Name
        <input required value={values.firstName} onChange={set("firstName")} />
      </label>

      <label>
        Last Name
        <input required value={values.lastName} onChange={set("lastName")} />
      </label>

      <label>
        Email
        <input required type="email" value={values.email} onChange={set("email")} />
      </label>

      <label>
        Phone
        <input value={values.phone || ""} onChange={set("phone")} />
      </label>

      <label>
        Notes
        <textarea value={values.notes || ""} onChange={set("notes")} />
      </label>

      <button className="btn" type="submit">
        {submitLabel}
      </button>
    </form>
  );
}

