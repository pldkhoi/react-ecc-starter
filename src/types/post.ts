import { z } from 'zod';

export const postSchema = z.object({
  id: z.string(),
  title: z.string(),
  body: z.string(),
  authorId: z.string(),
  createdAt: z.string(),
});

export const postListSchema = z.array(postSchema);

export type Post = z.infer<typeof postSchema>;

export const createPostSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters').max(120),
  body: z.string().min(10, 'Body must be at least 10 characters').max(2000),
});

export type CreatePostDto = z.infer<typeof createPostSchema>;

export const updatePostSchema = createPostSchema.partial();

export type UpdatePostDto = z.infer<typeof updatePostSchema>;
