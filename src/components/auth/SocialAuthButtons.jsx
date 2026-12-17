import Button from '../ui/Button';

// Real Google and GitHub sign-in is not built yet, so only demo mode shows these.
const socialEnabled = import.meta.env.VITE_USE_MOCK === 'true';

export default function SocialAuthButtons({ onSocial, disabled }) {
  if (!socialEnabled) return null;

  return (
    <>
    <div className="my-5 flex items-center gap-3">
      <span className="h-px flex-1 bg-surface-border" />
      <span className="text-xs uppercase text-ink-muted">or</span>
      <span className="h-px flex-1 bg-surface-border" />
    </div>
    <div className="flex flex-col gap-2">
      <Button
        variant="outline"
        onClick={() => onSocial('Google')}
        disabled={disabled}
        aria-label="Continue with Google"
      >
        Continue with Google
      </Button>
      <Button
        variant="outline"
        onClick={() => onSocial('GitHub')}
        disabled={disabled}
        aria-label="Continue with GitHub"
      >
        Continue with GitHub
      </Button>
    </div>
    </>
  );
}