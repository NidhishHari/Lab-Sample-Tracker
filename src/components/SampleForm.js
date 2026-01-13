import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";

function SampleForm({ addSample}) {
  const [sampleId, setSampleId] = useState("");
  const [sampleType, setSampleType] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!sampleId || !sampleType || !status) {
      alert("Please fill all fields");
      return;
    }

    await addDoc(collection(db, "samples"), {
      sampleId,
      sampleType,
      status
    });

    setSampleId("");
    setSampleType("");
    setStatus("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Lab Sample</h2>

      <input
        type="text"
        placeholder="Sample ID"
        value={sampleId}
        onChange={(e) => setSampleId(e.target.value)}
      />

      <input
        type="text"
        placeholder="Sample Type (DNA, RNA, etc.)"
        value={sampleType}
        onChange={(e) => setSampleType(e.target.value)}
      />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="">Select Status</option>
        <option>Collected</option>
        <option>In-Process</option>
        <option>Stored</option>
        <option>Discarded</option>
      </select>

      <button type="submit">Add Sample</button>
    </form>
  );
}

export default SampleForm;
