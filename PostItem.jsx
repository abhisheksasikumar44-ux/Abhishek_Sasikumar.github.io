import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import ImageUpload from '../components/ImageUpload';

const CATEGORIES = ['Electronics', 'ID Cards', 'Books', 'Accessories', 'Others'];

export default function PostItem() {
  const navigate = useNavigate();
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [possibleMatches, setPossibleMatches] = useState([]);
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: 'Others',
    status: 'lost',
    location: '',
    contactDetails: '',
    date: new Date().toISOString().slice(0, 10),
  });
  const [imageFiles, setImageFiles] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const fd = new FormData();
      Object.keys(form).forEach((k) => fd.append(k, form[k]));
      imageFiles.forEach((item) => {
        if (item.file) fd.append('images', item.file);
      });
      const { data } = await api.post('/items', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setPossibleMatches(data.possibleMatches || []);
      if (data.possibleMatches?.length) {
        setError('');
        setPossibleMatches(data.possibleMatches);
      }
      navigate('/my-posts');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to post item');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Post an item</h1>
      {error && (
        <div className="mb-4 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm">
          {error}
        </div>
      )}
      {possibleMatches.length > 0 && (
        <div className="mb-6 p-4 rounded-xl bg-campus-50 dark:bg-campus-900/20 border border-campus-200 dark:border-campus-800">
          <h3 className="font-semibold text-campus-800 dark:text-campus-200 mb-2">Possible matches for your lost item</h3>
          <div className="space-y-2">
            {possibleMatches.slice(0, 5).map((m) => (
              <a
                key={m._id}
                href={`/item/${m._id}`}
                className="block p-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-campus-500"
              >
                {m.title} – {m.category} (match: {m.matchScore}%)
              </a>
            ))}
          </div>
        </div>
      )}
      <form ref={formRef} onSubmit={handleSubmit} className="space-y-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Status</label>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="status" value="lost" checked={form.status === 'lost'} onChange={handleChange} className="text-campus-500" />
              <span>Lost</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="status" value="found" checked={form.status === 'found'} onChange={handleChange} className="text-campus-500" />
              <span>Found</span>
            </label>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Title *</label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
            className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-campus-500"
            placeholder="e.g. Blue wallet, iPhone 12"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={3}
            className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-campus-500"
            placeholder="Describe the item..."
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Category *</label>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-campus-500"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Location (where lost/found)</label>
          <input
            type="text"
            name="location"
            value={form.location}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-campus-500"
            placeholder="e.g. Library, Cafeteria"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Date</label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-campus-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Contact details</label>
          <input
            type="text"
            name="contactDetails"
            value={form.contactDetails}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-campus-500"
            placeholder="Phone or email for contact"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Photos (optional)</label>
          <ImageUpload value={imageFiles} onChange={setImageFiles} max={5} />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-lg bg-campus-500 text-white font-medium hover:bg-campus-600 disabled:opacity-50 transition"
        >
          {loading ? 'Posting...' : 'Post item'}
        </button>
      </form>
    </div>
  );
}
