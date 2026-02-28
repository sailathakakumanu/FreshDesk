import { useEffect, useState } from "react";
import API from "../services/api";

function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: ""
  });

  const fetchContacts = () => {
    API.get("/contacts?page=0&size=20")
      .then(res => setContacts(res.data.content))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      // UPDATE
      API.put(`/contacts/${editingId}`, form)
        .then(() => {
          fetchContacts();
          resetForm();
        })
        .catch(err => console.error(err));
    } else {
      // CREATE
      API.post("/contacts", form)
        .then(() => {
          fetchContacts();
          resetForm();
        })
        .catch(err => console.error(err));
    }
  };

  const handleEdit = (contact) => {
    setEditingId(contact.id);
    setForm({
      name: contact.name,
      email: contact.email,
      phone: contact.phone,
      company: contact.company
    });
  };

  const handleDelete = (id) => {
    API.delete(`/contacts/${id}`)
      .then(() => fetchContacts())
      .catch(err => console.error(err));
  };

  const resetForm = () => {
    setEditingId(null);
    setForm({
      name: "",
      email: "",
      phone: "",
      company: ""
    });
  };

  return (
    <div>
      <h2>{editingId ? "Edit Contact" : "Create Contact"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <br />

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <br />

        <input
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
        />
        <br />

        <input
          name="company"
          placeholder="Company"
          value={form.company}
          onChange={handleChange}
        />
        <br />

        <button type="submit">
          {editingId ? "Update Contact" : "Create Contact"}
        </button>

        {editingId && (
          <button
            type="button"
            onClick={resetForm}
            style={{ marginLeft: "10px" }}
          >
            Cancel
          </button>
        )}
      </form>

      <hr />

      <h2>Contacts List</h2>

      <ul>
        {contacts.map(contact => (
          <li key={contact.id}>
            {contact.name} - {contact.email}

            <button
              onClick={() => handleEdit(contact)}
              style={{ marginLeft: "10px" }}
            >
              Edit
            </button>

            <button
              onClick={() => handleDelete(contact.id)}
              style={{ marginLeft: "10px" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Contacts;