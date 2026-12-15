import { useEffect, useState } from 'react';
import { api } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import PostComposer from '../components/feed/PostComposer';
import PostCard from '../components/feed/PostCard';
import Spinner from '../components/ui/Spinner';

export default function Feed() {
  const { user } = useAuth();
  const { push } = useToast();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    api.posts.list()
      .then((data) => mounted && setPosts(data))
      .catch((err) => push(err.message || 'Could not load posts', 'error'))
      .finally(() => mounted && setLoading(false));
    return () => { mounted = false; };
  }, [push]);

  const handleCreate = async ({ type, title, body }) => {
    try {
      const post = await api.posts.create({
        type,
        title,
        body,
        authorId: user.id,
        authorName: user.fullName,
        authorSchool: user.school,
      });
      setPosts((p) => [post, ...p]);
      push('Posted!', 'success');
    } catch (err) {
      push(err.message || 'Could not create post', 'error');
    }
  };

  return (
    <div className="mx-auto max-w-2xl flex flex-col gap-4">
      <h1 className="text-xl font-semibold text-primary-800">Home Feed</h1>

      <PostComposer onCreate={handleCreate} />

      {loading ? (
        <Spinner label="Loading posts…" />
      ) : posts.length === 0 ? (
        <p className="text-ink-muted text-sm">No posts yet. Be the first to share something!</p>
      ) : (
        posts.map((p) => <PostCard key={p.id} post={p} />)
      )}
    </div>
  );
}