'use client';

import { useState } from 'react';

export default function AdminPage() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const slug = title.toLowerCase().replace(/ /g, '-');
    const res = await fetch('/api/blog', {
      method: 'POST',
      body: JSON.stringify({ title, slug, content }),
    });

    if (res.ok) {
      alert('Blog created!');
      setTitle('');
      setContent('');
    } else {
      alert('Failed to post');
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Write a Blog</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2"
          required
        />
        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="border p-2 h-48"
          required
        />
        <button type="submit" className="bg-black text-white p-2 rounded">
          Publish
        </button>
      </form>
    </div>
  );
}
