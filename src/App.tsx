import React, { useState } from 'react';
import './App.css';

function App() {
  const [form, setForm] = useState({
    main_url: '',
    gameplay_url: '',
    main_start: '',
    main_end: '',
    gameplay_start: '',
    gameplay_end: ''
  });

  const [loading, setLoading] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setDownloadUrl('');
    try {
      const res = await fetch('http://localhost:8000/create-shorts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      });

      const data = await res.json();
      if (data.success) {
        setDownloadUrl(`http://localhost:8000${data.download_url}`);
      } else {
        alert(`Failed: ${data.error}`);
      }
    } catch (err) {
      alert('Error submitting form.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <h1>YouTube Shorts Creator</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" name="main_url" placeholder="Main video URL" value={form.main_url} onChange={handleChange} required />
        <input type="text" name="main_start" placeholder="Main start time (e.g. 00:01:00)" value={form.main_start} onChange={handleChange} required />
        <input type="text" name="main_end" placeholder="Main end time (e.g. 00:01:30)" value={form.main_end} onChange={handleChange} required />

        <input type="text" name="gameplay_url" placeholder="Gameplay video URL" value={form.gameplay_url} onChange={handleChange} required />
        <input type="text" name="gameplay_start" placeholder="Gameplay start time" value={form.gameplay_start} onChange={handleChange} required />
        <input type="text" name="gameplay_end" placeholder="Gameplay end time" value={form.gameplay_end} onChange={handleChange} required />

        <button type="submit" disabled={loading}>
          {loading ? 'Processing...' : 'Create Shorts'}
        </button>
      </form>

      {downloadUrl && (
        <div>
          <p>✅ Shorts ready:</p>
          <a href={downloadUrl} target="_blank" rel="noopener noreferrer">Download Final Video</a>
        </div>
      )}
    </div>
  );
}

export default App;
