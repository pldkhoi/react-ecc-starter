import { useNavigate } from 'react-router';

import { PostForm } from '@/components/posts/post-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from '@/components/ui/use-toast';
import { useCreatePostMutation } from '@/hooks/use-create-post-mutation';

export default function NewPostPage() {
  const navigate = useNavigate();
  const createMutation = useCreatePostMutation();

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-6 py-16">
      <Card>
        <CardHeader>
          <CardTitle>New post</CardTitle>
          <CardDescription>Server is mocked by MSW for local development.</CardDescription>
        </CardHeader>
        <CardContent>
          <PostForm
            submitLabel="Create post"
            onSubmit={async (values) => {
              const post = await createMutation.mutateAsync(values);
              toast({ title: 'Post created', description: post.title });
              navigate(`/posts/${post.id}`);
            }}
          />
        </CardContent>
      </Card>
    </div>
  );
}
