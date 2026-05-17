import { ArrowLeft, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';

import { PostForm } from '@/components/posts/post-form';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from '@/components/ui/use-toast';
import { useDeletePostMutation } from '@/hooks/use-delete-post-mutation';
import { usePostQuery } from '@/hooks/use-post-query';
import { useUpdatePostMutation } from '@/hooks/use-update-post-mutation';

export default function PostDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data, isLoading, isError, error } = usePostQuery(id);
  const updateMutation = useUpdatePostMutation();
  const deleteMutation = useDeletePostMutation();
  const [isEditing, setIsEditing] = useState(false);

  if (isLoading) {
    return (
      <div className="mx-auto w-full max-w-2xl space-y-3 px-6 py-16">
        <Skeleton className="h-8 w-1/2" />
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-6 py-16">
        <p className="text-sm text-destructive">
          {error instanceof Error ? error.message : 'Post not found'}
        </p>
        <Button asChild variant="outline" size="sm" className="self-start">
          <Link to="/posts">
            <ArrowLeft className="h-4 w-4" />
            Back to posts
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-6 py-16">
      <Button asChild variant="ghost" size="sm" className="-ml-2 self-start">
        <Link to="/posts">
          <ArrowLeft className="h-4 w-4" />
          Back to posts
        </Link>
      </Button>

      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-4">
          <CardTitle>{isEditing ? 'Edit post' : data.title}</CardTitle>
          {!isEditing ? (
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={() => setIsEditing(true)}>
                Edit
              </Button>
              <Button
                size="sm"
                variant="destructive"
                onClick={async () => {
                  await deleteMutation.mutateAsync(data.id);
                  toast({ title: 'Post deleted' });
                  navigate('/posts');
                }}
              >
                <Trash2 className="h-4 w-4" />
                Delete
              </Button>
            </div>
          ) : null}
        </CardHeader>
        <CardContent>
          {isEditing ? (
            <PostForm
              defaultValues={{ title: data.title, body: data.body }}
              submitLabel="Save changes"
              onSubmit={async (values) => {
                await updateMutation.mutateAsync({ id: data.id, data: values });
                toast({ title: 'Post updated' });
                setIsEditing(false);
              }}
            />
          ) : (
            <p className="whitespace-pre-line text-sm text-muted-foreground">{data.body}</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
