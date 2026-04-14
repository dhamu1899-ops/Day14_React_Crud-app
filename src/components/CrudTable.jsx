import { useState } from "react";
import "./styles.css";

const CrudTable = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [data, setData] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // CREATE + UPDATE
  const handleAdd = () => {
    if (!name || !email) return;

    if (editIndex !== null) {
      // UPDATE
      const updatedData = [...data];
      updatedData[editIndex] = { name, email };
      setData(updatedData);
      setEditIndex(null);
    } else {
      // CREATE
      setData([...data, { name, email }]);
    }

    setName("");
    setEmail("");
  };

  // DELETE
  const handleDelete = (index) => {
    const filtered = data.filter((_, i) => i !== index);
    setData(filtered);
  };

  // EDIT
  const handleEdit = (index) => {
    setName(data[index].name);
    setEmail(data[index].email);
    setEditIndex(index);
  };

  return (
    <div className="container">
      <h2>CRUD Table</h2>

      {/* Input */}
      <div className="input-group">
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button className="add-btn" onClick={handleAdd}>
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </div>

      {/* Table */}
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan="3">No Data</td>
            </tr>
          ) : (
            data.map((item, index) => (
              <tr key={index}>
                <td>{item.name}</td>
                <td>{item.email}</td>
                <td>
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(index)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(index)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default CrudTable;