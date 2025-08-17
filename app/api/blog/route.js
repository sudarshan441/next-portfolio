import { connectDB } from '@/lib/mongodb';
import Blog from '@/models/Blog';

export async function GET() {
  await connectDB();
  const blogs = await Blog.find().sort({ createdAt: -1 });
  return Response.json(blogs);
}

export async function POST(req) {
  await connectDB();
  const data = await req.json();
  const blog = await Blog.create(data);
  return Response.json(blog);
}
