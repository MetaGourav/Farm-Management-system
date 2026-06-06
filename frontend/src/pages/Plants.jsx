import { useMemo, useState } from 'react';

const initialPlants = [
  { id: 'P001', name: 'Tomato', soil: 'Loamy' },
  { id: 'P002', name: 'Carrot', soil: 'Sandy' },
  { id: 'P003', name: 'Lettuce', soil: 'Clay' },
];

function Plants() {
  const [plants, setPlants] = useState(initialPlants);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ id: '', name: '', soil: '' });

  const filteredPlants = useMemo(() => {
    return plants.filter((plant) =>
      `${plant.id} ${plant.name} ${plant.soil}`.toLowerCase().includes(search.toLowerCase())
    );
  }, [plants, search]);

  const handleAdd = (event) => {
    event.preventDefault();
    if (!form.id || !form.name || !form.soil) return;
    setPlants((prev) => [...prev, { ...form }]);
    setForm({ id: '', name: '', soil: '' });
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section className="section-card">
      <h2>Plant Listings</h2>
      <p>Browse the plant collection and add new plant records for your farm.</p>

      <div className="spacing-sm">
        <input
          className="form-control"
          placeholder="Search plants..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="table-wrapper spacing-sm">
        <table>
          <thead>
            <tr>
              <th>Plant ID</th>
              <th>Name</th>
              <th>Soil Type</th>
            </tr>
          </thead>
          <tbody>
            {filteredPlants.map((plant) => (
              <tr key={plant.id}>
                <td>{plant.id}</td>
                <td>{plant.name}</td>
                <td>{plant.soil}</td>
              </tr>
            ))}
            {filteredPlants.length === 0 && (
              <tr>
                <td colSpan="3">No plants found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="section-card">
        <h3>Add New Plant</h3>
        <form className="form-grid" onSubmit={handleAdd}>
          <input
            className="form-control"
            name="id"
            placeholder="Plant ID"
            value={form.id}
            onChange={handleChange}
            required
          />
          <input
            className="form-control"
            name="name"
            placeholder="Plant Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            className="form-control"
            name="soil"
            placeholder="Soil Type"
            value={form.soil}
            onChange={handleChange}
            required
          />
          <button type="submit" className="button">
            Add Plant
          </button>
        </form>
      </div>
    </section>
  );
}

export default Plants;
