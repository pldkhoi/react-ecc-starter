import { useMutation, useQueryClient } from '@tanstack/react-query';

import { deletePost } from '@/api/posts';
import { postsQueryKey } from '@/hooks/use-posts-query';
import type { Post } from '@/types/post';

export function useDeletePostMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deletePost(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: postsQueryKey });
      const previousList = queryClient.getQueryData<Post[]>(postsQueryKey);
      if (previousList) {
        queryClient.setQueryData<Post[]>(
          postsQueryKey,
          previousList.filter((post) => post.id !== id),
        );
      }
      return { previousList };
    },
    onError: (_error, _id, context) => {
      if (context?.previousList) queryClient.setQueryData(postsQueryKey, context.previousList);
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: postsQueryKey });
    },
  });
}
