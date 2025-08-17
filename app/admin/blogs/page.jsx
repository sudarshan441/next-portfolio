"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function BlogList() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch("/api/blogs")
      .then(res => res.json())
      .then(setBlogs);
  }, []);

  const deleteBlog = async (slug) => {
    if (!confirm("Delete this blog?")) return;
    await fetch(`/api/blogs/${slug}`, { method: "DELETE" });
    setBlogs(prev => prev.filter(blog => blog.slug !== slug));
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">All Blog Posts</h1>
      <Link href="/admin/blog-form" className="text-blue-500 underline">+ New Post</Link>
      <ul className="mt-4 space-y-2">
        {blogs.map(blog => (
          <li key={blog.slug} className="border p-4 rounded flex justify-between items-center">
            <div>
              <h2 className="font-bold">{blog.title}</h2>
              <p className="text-sm text-gray-500">{blog.slug}</p>
            </div>
            <div className="flex gap-2">
              <Link href={`/admin/edit/${blog.slug}`} className="text-blue-600">Edit</Link>
              <button onClick={() => deleteBlog(blog.slug)} className="text-red-600">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
