import { useMemo, useState } from 'react';

const initialMedicines = [
  { id: 'M001', name: 'Nutrient Mix', type: 'Fertilizer', cost: '150' },
  { id: 'M002', name: 'Fungicide', type: 'Pesticide', cost: '220' },
  { id: 'M003', name: 'Growth Booster', type: 'Supplement', cost: '180' },
];

function Medicines() {
  const [medicines, setMedicines] = useState(initialMedicines);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ id: '', name: '', type: '', cost: '' });

  const filteredMedicines = useMemo(() => {
    return medicines.filter((item) =>
      `${item.id} ${item.name} ${item.type} ${item.cost}`.toLowerCase().includes(search.toLowerCase())
    );
  }, [medicines, search]);

  const handleAdd = (event) => {
    event.preventDefault();
    if (!form.id || !form.name || !form.type || !form.cost) return;
    setMedicines((prev) => [...prev, { ...form }]);
    setForm({ id: '', name: '', type: '', cost: '' });
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section className="section-card">
      <h2>Medicine Catalog</h2>
      <p>Manage agricultural medicines with type and cost details.</p>

      <div className="spacing-sm">
        <input
          className="form-control"
          placeholder="Search medicines..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="table-wrapper spacing-sm">
        <table>
          <thead>
            <tr>
              <th>Medicine ID</th>
              <th>Name</th>
              <th>Type</th>
              <th>Cost</th>
            </tr>
          </thead>
          <tbody>
            {filteredMedicines.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.type}</td>
                <td>{item.cost}</td>
              </tr>
            ))}
            {filteredMedicines.length === 0 && (
              <tr>
                <td colSpan="4">No medicines found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="section-card">
        <h3>Add New Medicine</h3>
        <form className="form-grid" onSubmit={handleAdd}>
          <input
            className="form-control"
            name="id"
            placeholder="Medicine ID"
            value={form.id}
            onChange={handleChange}
            required
          />
          <input
            className="form-control"
            name="name"
            placeholder="Medicine Name"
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
          <input
            className="form-control"
            name="cost"
            placeholder="Cost"
            value={form.cost}
            onChange={handleChange}
            required
          />
          <button type="submit" className="button">
            Add Medicine
          </button>
        </form>
      </div>
    </section>
  );
}

export default Medicines;
