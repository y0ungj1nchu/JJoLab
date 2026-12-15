import type { SleepResult } from '../types/sleep';

async function copyTextWithFallback(text: string): Promise<boolean> {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();

  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(textarea);
  return ok;
}

export async function shareResult(
  result: SleepResult
): Promise<'shared' | 'copied' | 'cancelled' | 'failed'> {
  const shareUrl = window.location.href;
  const summaryText =
    `[JJo Lab (쪼렙) · LAB 01 수면]\n` +
    `내 수면 점수는 ${result.total}점 (${result.tier.level})!\n` +
    `결과: ${result.tier.name} · ${result.tier.characterName}\n` +
    `내 수면 유형: ${result.sleepType.name}\n` +
    `${shareUrl}`;

  if (navigator.share) {
    try {
      await navigator.share({
        title: 'JJo Lab (쪼렙) · LAB 01 수면 연구 결과',
        text: summaryText,
        url: shareUrl,
      });
      return 'shared';
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return 'cancelled';
      }
    }
  }

  const copied = await copyTextWithFallback(summaryText);
  return copied ? 'copied' : 'failed';
}
