import { useQuery } from '@tanstack/react-query';

import { getPost } from '@/api/posts';

export function postQueryKey(id: string) {
  return ['posts', id] as const;
}

export function usePostQuery(id: string | undefined) {
  return useQuery({
    queryKey: postQueryKey(id ?? ''),
    queryFn: ({ signal }) => {
      if (!id) throw new Error('Post id is required');
      return getPost(id, signal);
    },
    enabled: Boolean(id),
  });
}
