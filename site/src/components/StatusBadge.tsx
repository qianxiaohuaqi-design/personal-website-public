import type { ProjectStatus } from '../data/works';

interface StatusBadgeProps {
  status: ProjectStatus | string;
  tone?: 'dark' | 'light';
}

export function StatusBadge({ status, tone = 'light' }: StatusBadgeProps) {
  const isLive =
    status.includes('已部署') ||
    status.includes('已上线') ||
    status.includes('已发布') ||
    status.includes('已录用') ||
    status.includes('可交互');
  const isActive = status.includes('联调') || status.includes('整理') || status.includes('投稿');

  const dotColor = isLive
    ? 'bg-emerald-500'
    : isActive
      ? 'bg-[#111111]'
      : 'bg-[#71717A]';

  const surfaceClass =
    tone === 'dark'
      ? 'border-white/18 bg-white/10 text-[#F7F7F2]'
      : 'border-[#111111]/16 bg-white text-[#111111]';

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-medium ${surfaceClass}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
      <span>{status}</span>
    </span>
  );
}
