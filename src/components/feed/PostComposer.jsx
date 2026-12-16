import { useState } from 'react';
import { POST_TYPES, POST_TYPE_LABELS } from '../../utils/constants';
import Card from '../ui/Card';
import Input from '../ui/Input';
import Button from '../ui/Button';

export default function PostComposer({ onCreate }) {
  const [type, setType] = useState(POST_TYPES.IDEA);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setSubmitting(true);
    try {
      await onCreate({ type, title: title.trim(), body: body.trim() });
      setTitle('');
      setBody('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card>
      <form onSubmit={submit} className="flex flex-col gap-3">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Post type">
          {Object.values(POST_TYPES).map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={type === t}
              onClick={() => setType(t)}
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                type === t
                  ? 'bg-primary-700 text-white'
                  : 'bg-surface-soft text-ink-soft hover:bg-surface-border'
              }`}
            >
              {POST_TYPE_LABELS[t]}
            </button>
          ))}
        </div>

        <Input
          label="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What's on your mind?"
        />

        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={2}
          placeholder="Add more details (optional)"
          className="rounded-lg border border-surface-border bg-surface px-3 py-2 text-sm"
        />

        <div className="flex justify-end">
          <Button type="submit" disabled={submitting || !title.trim()}>
            {submitting ? 'Posting…' : 'Post'}
          </Button>
        </div>
      </form>
    </Card>
  );
}