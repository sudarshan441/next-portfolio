import mongoose from 'mongoose';

const BlogSchema = new mongoose.Schema(
  {
    title: String,
    content: String,
    slug: { type: String, unique: true },
    author: String,
    tags: [String],
    coverImage: String,
    published: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.models.Blog || mongoose.model('Blog', BlogSchema);
