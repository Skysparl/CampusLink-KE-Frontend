import Button from '../ui/Button';

export default function SocialAuthButtons({ onSocial, disabled }) {
  return (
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
  );
}