import { connectDB } from '@/lib/mongodb';
import Blog from '@/models/Blog';

export async function GET(_, { params }) {
  await connectDB();
  const blog = await Blog.findOne({ slug: params.slug });
  return Response.json(blog);
}

export async function PUT(req, { params }) {
  await connectDB();
  const data = await req.json();
  const updated = await Blog.findOneAndUpdate({ slug: params.slug }, data, { new: true });
  return Response.json(updated);
}

export async function DELETE(_, { params }) {
  await connectDB();
  await Blog.findOneAndDelete({ slug: params.slug });
  return Response.json({ message: 'Deleted successfully' });
}
