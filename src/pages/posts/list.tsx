import { Plus } from 'lucide-react';
import { Link } from 'react-router';

import { PostList } from '@/components/posts/post-list';
import { Button } from '@/components/ui/button';

export default function PostsListPage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-16">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Posts</h1>
          <p className="text-sm text-muted-foreground">
            Mocked by MSW. Try create, edit, delete — UI updates optimistically.
          </p>
        </div>
        <Button asChild>
          <Link to="/posts/new">
            <Plus className="h-4 w-4" />
            New post
          </Link>
        </Button>
      </div>
      <PostList />
    </div>
  );
}
