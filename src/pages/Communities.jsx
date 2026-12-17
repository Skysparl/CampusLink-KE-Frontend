
import { useEffect, useState } from 'react';
import { api } from '../services/api';
import { useToast } from '../hooks/useToast';
import Spinner from '../components/ui/Spinner';

export default function Communities() {
  const [communities, setCommunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(null);
  const { push } = useToast();

  useEffect(() => {
    let mounted = true;

    api.communities.list()
      .then((data) => {
        if (mounted) setCommunities(data);
      })
      .catch((err) => {
        if (mounted) {
          push(err.message || 'Could not load communities', 'error');
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [push]);

  async function handleJoin(id, joined) {
    setJoining(id);

    try {
      await (joined ? api.communities.leave(id) : api.communities.join(id));

      const updated = await api.communities.list();
      setCommunities(updated);

      push('Community updated successfully!', 'success');
    } catch (err) {
      push(err.message || 'Could not update community', 'error');
    } finally {
      setJoining(null);
    }
  }

  if (loading) {
    return <Spinner label="Loading communities..." />;
  }

  return (
    <div className="mx-auto max-w-5xl flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-primary-800">
          Campus Communities
        </h1>

        <p className="mt-2 text-sm text-ink-muted">
          Discover communities, meet students, and explore shared interests.
        </p>
      </div>

      {communities.length === 0 ? (
        <p className="text-sm text-ink-muted">
          No communities available yet.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {communities.map((community) => (
            <div
              key={community.id}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <h2 className="font-semibold text-primary-800">
                {community.name}
              </h2>

              <p className="mt-2 text-sm text-ink-muted">
                {community.description}
              </p>

              {community.memberCount != null && (
                <p className="mt-3 text-xs text-ink-muted">
                  {community.memberCount} members
                </p>
              )}

              <button
                type="button"
                onClick={() => handleJoin(community.id, community.joined)}
                disabled={joining === community.id}
                className="mt-4 rounded-lg bg-primary-700 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
              >
                {joining === community.id
                  ? 'Please wait...'
                  : community.joined ? 'Leave Community' : 'Join Community'}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
