import { Logo } from "./Logo";

export function Watermark() {
  return (
    <div className="watermark select-none" aria-hidden>
      <Logo size="sm" />
    </div>
  );
}
