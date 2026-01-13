import { useState, useEffect } from "react";
import "./App.css";
import SampleForm from "./components/SampleForm";

function App() {
  const [samples, setSamples] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => {
    const storedSamples = localStorage.getItem("samples");
  if (storedSamples) {
    setSamples(JSON.parse(storedSamples));
  }
}, []);

 const addSample = (sample) => {
  const updatedSamples = [...samples, sample];
  setSamples(updatedSamples);
  localStorage.setItem("samples", JSON.stringify(updatedSamples));
};

const deleteSample = (indexToDelete) => {
  const updatedSamples = samples.filter((_, index) => index !== indexToDelete);
  setSamples(updatedSamples);
  localStorage.setItem("samples", JSON.stringify(updatedSamples));
};

  return (
    <div>
      <h1>Lab Sample Tracker</h1>
      <SampleForm addSample={addSample} />

      <h2>Sample List</h2>
      <input
  type="text"
  placeholder="Search by Sample ID"
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
/>

<select
  value={statusFilter}
  onChange={(e) => setStatusFilter(e.target.value)}
>
  <option value="">All Statuses</option>
  <option>Collected</option>
  <option>In-Process</option>
  <option>Stored</option>
  <option>Discarded</option>
</select>

<table>
  <thead>
    <tr>
      <th>Sample ID</th>
      <th>Sample Type</th>
      <th>Status</th>
      <th>Action</th>
    </tr>
  </thead>

  <tbody>
    {samples
  .filter((s) =>
  s.sampleId.toLowerCase().includes(searchTerm.toLowerCase()) &&
  (statusFilter === "" || s.status === statusFilter)
)
  .map((s, index) => (
      <tr key={index}>
        <td>{s.sampleId}</td>
        <td>{s.sampleType}</td>
        <td>
  <span className={`status ${s.status.replace(" ", "-")}`}>{s.status}</span>
</td>
          <td>
            <button onClick={() => deleteSample(index)}>Delete</button>
          </td>
      </tr>
    ))}
  </tbody>
</table>

    </div>
  );
}

export default App;
