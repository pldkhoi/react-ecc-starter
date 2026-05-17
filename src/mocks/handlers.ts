import { HttpResponse, http } from 'msw';

import { env } from '@/env';
import { initialPosts, mockToken, mockUser, nextPostId } from '@/mocks/data';
import type { Post } from '@/types/post';

const posts: Post[] = [...initialPosts];

function findPost(id: string): Post | undefined {
  return posts.find((post) => post.id === id);
}

function api(path: string): string {
  return `${env.apiUrl.replace(/\/$/, '')}${path}`;
}

export const handlers = [
  http.post(api('/auth/login'), async ({ request }) => {
    const body = (await request.json()) as { email?: string; password?: string };
    if (!body.email || !body.password) {
      return HttpResponse.json({ message: 'Invalid credentials' }, { status: 400 });
    }
    return HttpResponse.json({ token: mockToken, user: mockUser });
  }),

  http.get(api('/auth/me'), ({ request }) => {
    const auth = request.headers.get('Authorization');
    if (auth !== `Bearer ${mockToken}`) {
      return HttpResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }
    return HttpResponse.json(mockUser);
  }),

  http.get(api('/posts'), () => HttpResponse.json(posts)),

  http.get(api('/posts/:id'), ({ params }) => {
    const post = findPost(String(params.id));
    if (!post) return HttpResponse.json({ message: 'Not found' }, { status: 404 });
    return HttpResponse.json(post);
  }),

  http.post(api('/posts'), async ({ request }) => {
    const body = (await request.json()) as { title: string; body: string };
    const post: Post = {
      id: nextPostId(),
      title: body.title,
      body: body.body,
      authorId: mockUser.id,
      createdAt: new Date().toISOString(),
    };
    posts.unshift(post);
    return HttpResponse.json(post, { status: 201 });
  }),

  http.patch(api('/posts/:id'), async ({ params, request }) => {
    const post = findPost(String(params.id));
    if (!post) return HttpResponse.json({ message: 'Not found' }, { status: 404 });
    const body = (await request.json()) as { title?: string; body?: string };
    Object.assign(post, body);
    return HttpResponse.json(post);
  }),

  http.delete(api('/posts/:id'), ({ params }) => {
    const index = posts.findIndex((post) => post.id === String(params.id));
    if (index === -1) return HttpResponse.json({ message: 'Not found' }, { status: 404 });
    posts.splice(index, 1);
    return new HttpResponse(null, { status: 204 });
  }),
];
