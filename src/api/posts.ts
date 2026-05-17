import { request } from '@/lib/http-client';
import {
  type CreatePostDto,
  type Post,
  postListSchema,
  postSchema,
  type UpdatePostDto,
} from '@/types/post';

export function listPosts(signal?: AbortSignal): Promise<Post[]> {
  return request('/posts', { signal, schema: postListSchema });
}

export function getPost(id: string, signal?: AbortSignal): Promise<Post> {
  return request(`/posts/${id}`, { signal, schema: postSchema });
}

export function createPost(data: CreatePostDto): Promise<Post> {
  return request('/posts', { method: 'POST', body: data, schema: postSchema });
}

export function updatePost(id: string, data: UpdatePostDto): Promise<Post> {
  return request(`/posts/${id}`, { method: 'PATCH', body: data, schema: postSchema });
}

export function deletePost(id: string): Promise<void> {
  return request(`/posts/${id}`, { method: 'DELETE' });
}
