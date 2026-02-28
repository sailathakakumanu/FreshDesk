import { useEffect, useState } from "react";
import API from "../services/api";

function Tickets() {
  const [tickets, setTickets] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "OPEN",
    priority: "LOW",
    contactId: ""
  });

  const fetchContacts = () => {
    API.get("/contacts?page=0&size=100")
      .then(res => setContacts(res.data.content))
      .catch(err => console.error(err));
  };

  const fetchTickets = () => {
    API.get(`/tickets?page=${page}&size=5`)
      .then(res => {
        setTickets(res.data.content);
        setTotalPages(res.data.totalPages);
      })
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchTickets();
  }, [page]);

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
      API.put(`/tickets/${editingId}`, form)
        .then(() => {
          fetchTickets();
          resetForm();
        })
        .catch(err => console.error(err));
    } else {
      // CREATE
      API.post("/tickets", form)
        .then(() => {
          fetchTickets();
          resetForm();
        })
        .catch(err => console.error(err));
    }
  };

  const handleEdit = (ticket) => {
    setEditingId(ticket.id);
    setForm({
      title: ticket.title,
      description: ticket.description,
      status: ticket.status,
      priority: ticket.priority,
      contactId: ticket.contact?.id || ""
    });
  };

  const handleDelete = (id) => {
    API.delete(`/tickets/${id}`)
      .then(() => fetchTickets())
      .catch(err => console.error(err));
  };

  const resetForm = () => {
    setEditingId(null);
    setForm({
      title: "",
      description: "",
      status: "OPEN",
      priority: "LOW",
      contactId: ""
    });
  };

  return (
    <div>
      <h2>{editingId ? "Edit Ticket" : "Create Ticket"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          required
        />
        <br />

        <input
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />
        <br />

        <select name="status" value={form.status} onChange={handleChange}>
          <option value="OPEN">OPEN</option>
          <option value="IN_PROGRESS">IN_PROGRESS</option>
          <option value="CLOSED">CLOSED</option>
        </select>
        <br />

        <select name="priority" value={form.priority} onChange={handleChange}>
          <option value="LOW">LOW</option>
          <option value="MEDIUM">MEDIUM</option>
          <option value="HIGH">HIGH</option>
        </select>
        <br />

        <select
          name="contactId"
          value={form.contactId}
          onChange={handleChange}
          required
        >
          <option value="">Select Contact</option>
          {contacts.map(contact => (
            <option key={contact.id} value={contact.id}>
              {contact.name} ({contact.email})
            </option>
          ))}
        </select>
        <br />

        <button type="submit">
          {editingId ? "Update Ticket" : "Create Ticket"}
        </button>

        {editingId && (
          <button type="button" onClick={resetForm} style={{ marginLeft: "10px" }}>
            Cancel
          </button>
        )}
      </form>

      <hr />

      <h2>Tickets List</h2>

      <ul>
        {tickets.map(ticket => (
          <li key={ticket.id}>
            {ticket.title} - {ticket.status} - {ticket.priority} -{" "}
            {ticket.contact?.name}

            <button
              onClick={() => handleEdit(ticket)}
              style={{ marginLeft: "10px" }}
            >
              Edit
            </button>

            <button
              onClick={() => handleDelete(ticket.id)}
              style={{ marginLeft: "10px" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      <div style={{ marginTop: "20px" }}>
        <button
          disabled={page === 0}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </button>

        <span style={{ margin: "0 10px" }}>
          Page {page + 1} of {totalPages}
        </span>

        <button
          disabled={page + 1 === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Tickets;