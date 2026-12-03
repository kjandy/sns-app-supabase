import { PostRow } from '@/components/PostRow';
import { dummyPosts } from '@/lib/dummyData';

export default function Home() {
  return (
    <main className="mx-auto min-h-screen max-w-2xl border-x">
      {dummyPosts.map((post) => (
        <PostRow key={post.id} post={post} />
      ))}
    </main>
  );
}
