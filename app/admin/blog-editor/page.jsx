'use client';
import { useState } from 'react';

export default function BlogEditorPage() {
  const [form, setForm] = useState({
    title: '',
    slug: '',
    author: '',
    tags: '',
    content: '',
    coverImage: '',
    published: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/blog', {
      method: 'POST',
      body: JSON.stringify({
        ...form,
        tags: form.tags.split(',').map(tag => tag.trim()),
      }),
    });
    const data = await res.json();
    alert('Blog created: ' + data.title);
  };

  return (
    <div className="max-w-4xl mx-auto py-10">
      <h2 className="text-2xl font-bold mb-6">Create Blog Post</h2>
      <form onSubmit={handleSubmit} className="grid gap-4">
        <input type="text" name="title" placeholder="Title" value={form.title} onChange={handleChange} className="p-2 border rounded" required />
        <input type="text" name="slug" placeholder="Slug (unique)" value={form.slug} onChange={handleChange} className="p-2 border rounded" required />
        <input type="text" name="author" placeholder="Author" value={form.author} onChange={handleChange} className="p-2 border rounded" required />
        <input type="text" name="tags" placeholder="Tags (comma separated)" value={form.tags} onChange={handleChange} className="p-2 border rounded" />
        <input type="text" name="coverImage" placeholder="Cover Image URL" value={form.coverImage} onChange={handleChange} className="p-2 border rounded" />
        <textarea name="content" placeholder="Content" rows={10} value={form.content} onChange={handleChange} className="p-2 border rounded" />
        <label className="flex items-center gap-2">
          <input type="checkbox" name="published" checked={form.published} onChange={handleChange} />
          Publish
        </label>
        <button type="submit" className="bg-black text-white py-2 px-4 rounded">Create Post</button>
      </form>
    </div>
  );
}
