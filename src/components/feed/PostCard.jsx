import { POST_TYPE_LABELS } from '../../utils/constants';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Avatar from '../ui/Avatar';

export default function PostCard({ post }) {
  return (
    <Card>
      <div className="flex items-start gap-3">
        <Avatar name={post.author?.fullName || 'Student'} size="sm" src={post.author?.avatarUrl} />
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-medium text-ink">{post.author?.fullName}</span>
            <span className="text-xs text-ink-muted">· {post.author?.school}</span>
            <Badge tone={post.type}>{POST_TYPE_LABELS[post.type]}</Badge>
          </div>
          <h3 className="mt-1 font-semibold text-ink">{post.title}</h3>
          {post.body && <p className="mt-1 text-sm text-ink-soft">{post.body}</p>}
          {post.tags?.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {post.tags.map((t) => (
                <span key={t} className="text-xs text-ink-muted">#{t}</span>
              ))}
            </div>
          )}
          <div className="mt-3 flex items-center gap-4 text-xs text-ink-muted">
            <span>{post.likes ?? 0} likes</span>
            <span>{post.commentCount ?? 0} comments</span>
          </div>
        </div>
      </div>
    </Card>
  );
}