import { useMutation, useQueryClient } from '@tanstack/react-query';

import { createPost } from '@/api/posts';
import { postsQueryKey } from '@/hooks/use-posts-query';
import type { CreatePostDto } from '@/types/post';

export function useCreatePostMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreatePostDto) => createPost(data),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: postsQueryKey });
    },
  });
}
