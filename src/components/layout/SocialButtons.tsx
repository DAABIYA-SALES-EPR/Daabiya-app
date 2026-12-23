import { SocialButton } from "@/components/ui/buttonClasses";

export function SocialButtons({
  onGoogle,
  onGitHub,
}: {
  onGoogle?: () => void;
  onGitHub?: () => void;
}) {
  return (
    <>
      <div className="flex flex-col gap-2.5">
        <SocialButton provider="google" onClick={onGoogle} />
        <SocialButton provider="github" onClick={onGitHub} />
      </div>

      <div className="my-5 flex items-center gap-3 text-[11px] text-[color:var(--text-subtle)]">
        <span className="h-px flex-1 bg-[var(--border-subtle)]" />
        <span>or continue with email</span>
        <span className="h-px flex-1 bg-[var(--border-subtle)]" />
      </div>
    </>
  );
}
