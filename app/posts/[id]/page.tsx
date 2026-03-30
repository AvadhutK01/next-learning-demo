import { Metadata } from 'next';
import { notFound } from 'next/navigation';


const posts: Record<string, { title: string; content: string }> = {
  '1': { title: 'First Post', content: 'This is the first post.' },
  '2': { title: 'Second Post', content: 'This is the second post.' },
};


export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const post = posts[params.id];
  if (!post) {
    return { title: 'Post Not Found - My Blog', description: 'No post found.' };
  }
  return {
    title: `Post ${params.id} - My Blog`,
    description: post.content,
  };
}


interface PostPageProps {
  params: { id: string };
}

export default function PostPage({ params }: PostPageProps) {
  const post = posts[params.id];
  if (!post) return notFound();
  return (
    <main>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </main>
  );
}
