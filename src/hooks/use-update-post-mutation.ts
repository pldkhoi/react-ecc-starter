import { useMutation, useQueryClient } from '@tanstack/react-query';

import { updatePost } from '@/api/posts';
import { postQueryKey } from '@/hooks/use-post-query';
import { postsQueryKey } from '@/hooks/use-posts-query';
import type { Post, UpdatePostDto } from '@/types/post';

interface UpdateVariables {
  id: string;
  data: UpdatePostDto;
}

export function useUpdatePostMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: UpdateVariables) => updatePost(id, data),
    onMutate: async ({ id, data }) => {
      await queryClient.cancelQueries({ queryKey: postsQueryKey });
      await queryClient.cancelQueries({ queryKey: postQueryKey(id) });

      const previousList = queryClient.getQueryData<Post[]>(postsQueryKey);
      const previousItem = queryClient.getQueryData<Post>(postQueryKey(id));

      if (previousList) {
        queryClient.setQueryData<Post[]>(
          postsQueryKey,
          previousList.map((post) => (post.id === id ? { ...post, ...data } : post)),
        );
      }
      if (previousItem) {
        queryClient.setQueryData<Post>(postQueryKey(id), { ...previousItem, ...data });
      }

      return { previousList, previousItem };
    },
    onError: (_error, { id }, context) => {
      if (context?.previousList) queryClient.setQueryData(postsQueryKey, context.previousList);
      if (context?.previousItem) queryClient.setQueryData(postQueryKey(id), context.previousItem);
    },
    onSettled: (_data, _error, { id }) => {
      void queryClient.invalidateQueries({ queryKey: postsQueryKey });
      void queryClient.invalidateQueries({ queryKey: postQueryKey(id) });
    },
  });
}
