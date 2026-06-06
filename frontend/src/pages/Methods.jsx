import { useMemo, useState } from 'react';

const initialMethods = [
  { id: 'T001', name: 'Hydroponics', type: 'Soilless' },
  { id: 'T002', name: 'Crop Rotation', type: 'Sustainable' },
  { id: 'T003', name: 'Mulching', type: 'Soil Care' },
];

function Methods() {
  const [methods, setMethods] = useState(initialMethods);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ id: '', name: '', type: '' });

  const filteredMethods = useMemo(() => {
    return methods.filter((item) =>
      `${item.id} ${item.name} ${item.type}`.toLowerCase().includes(search.toLowerCase())
    );
  }, [methods, search]);

  const handleAdd = (event) => {
    event.preventDefault();
    if (!form.id || !form.name || !form.type) return;
    setMethods((prev) => [...prev, { ...form }]);
    setForm({ id: '', name: '', type: '' });
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section className="section-card">
      <h2>Method Library</h2>
      <p>Track farming methods and improve your agricultural workflow.</p>

      <div className="spacing-sm">
        <input
          className="form-control"
          placeholder="Search methods..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="table-wrapper spacing-sm">
        <table>
          <thead>
            <tr>
              <th>Method ID</th>
              <th>Name</th>
              <th>Type</th>
            </tr>
          </thead>
          <tbody>
            {filteredMethods.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.type}</td>
              </tr>
            ))}
            {filteredMethods.length === 0 && (
              <tr>
                <td colSpan="3">No methods found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="section-card">
        <h3>Add New Method</h3>
        <form className="form-grid" onSubmit={handleAdd}>
          <input
            className="form-control"
            name="id"
            placeholder="Method ID"
            value={form.id}
            onChange={handleChange}
            required
          />
          <input
            className="form-control"
            name="name"
            placeholder="Method Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            className="form-control"
            name="type"
            placeholder="Type"
            value={form.type}
            onChange={handleChange}
            required
          />
          <button type="submit" className="button">
            Add Method
          </button>
        </form>
      </div>
    </section>
  );
}

export default Methods;
