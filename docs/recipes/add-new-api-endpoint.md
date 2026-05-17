# Recipe: add a new API endpoint

Wire a new backend endpoint end-to-end: types → API wrapper → query hook → component.

Example: `GET /comments` returning a list of comments.

## 1. Define the type + Zod schema

`src/types/comment.ts`:

```ts
import { z } from 'zod';

export const commentSchema = z.object({
  id: z.string(),
  postId: z.string(),
  authorName: z.string(),
  body: z.string(),
  createdAt: z.string(),
});

export const commentListSchema = z.array(commentSchema);

export type Comment = z.infer<typeof commentSchema>;

export const createCommentSchema = z.object({
  postId: z.string(),
  body: z.string().min(1).max(500),
});

export type CreateCommentDto = z.infer<typeof createCommentSchema>;
```

## 2. Add the API wrapper

`src/api/comments.ts`:

```ts
import { request } from '@/lib/http-client';
import {
  type Comment,
  commentListSchema,
  type CreateCommentDto,
  commentSchema,
} from '@/types/comment';

export function listComments(postId: string, signal?: AbortSignal): Promise<Comment[]> {
  return request(`/posts/${postId}/comments`, { signal, schema: commentListSchema });
}

export function createComment(data: CreateCommentDto): Promise<Comment> {
  return request(`/posts/${data.postId}/comments`, {
    method: 'POST',
    body: { body: data.body },
    schema: commentSchema,
  });
}
```

- Pure functions, no React
- Pass `signal` for query cancellation
- Pass a `schema` so responses are validated + typed

## 3. Add a query hook

`src/hooks/use-comments-query.ts`:

```ts
import { useQuery } from '@tanstack/react-query';

import { listComments } from '@/api/comments';

export function commentsQueryKey(postId: string) {
  return ['comments', postId] as const;
}

export function useCommentsQuery(postId: string) {
  return useQuery({
    queryKey: commentsQueryKey(postId),
    queryFn: ({ signal }) => listComments(postId, signal),
    enabled: Boolean(postId),
  });
}
```

- Query keys are arrays starting with the domain
- Co-locate the key factory next to the hook so callers don't reinvent it

## 4. Add a mutation hook (if mutating)

`src/hooks/use-create-comment-mutation.ts`:

```ts
import { useMutation, useQueryClient } from '@tanstack/react-query';

import { createComment } from '@/api/comments';
import { commentsQueryKey } from '@/hooks/use-comments-query';
import type { CreateCommentDto } from '@/types/comment';

export function useCreateCommentMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateCommentDto) => createComment(data),
    onSuccess: (_data, { postId }) => {
      void queryClient.invalidateQueries({ queryKey: commentsQueryKey(postId) });
    },
  });
}
```

For optimistic updates, see `src/hooks/use-update-post-mutation.ts` for the snapshot + rollback pattern.

## 5. Mock the endpoint (for dev / E2E)

`src/mocks/handlers.ts`:

```ts
http.get(api('/posts/:postId/comments'), ({ params }) => {
  return HttpResponse.json([]); // or seed data
}),

http.post(api('/posts/:postId/comments'), async ({ params, request }) => {
  const body = (await request.json()) as { body: string };
  return HttpResponse.json({
    id: 'c-' + Date.now(),
    postId: String(params.postId),
    authorName: 'Demo',
    body: body.body,
    createdAt: new Date().toISOString(),
  }, { status: 201 });
}),
```

## 6. Use in a component

```tsx
const { data, isLoading, isError } = useCommentsQuery(postId);

if (isLoading) return <Skeleton />;
if (isError) return <ErrorRetry />;
return <CommentList comments={data ?? []} />;
```

## 7. Verify

```bash
bun run type-check
bun run lint
bun run test
bun dev   # navigate to a post detail, comments should load
```
