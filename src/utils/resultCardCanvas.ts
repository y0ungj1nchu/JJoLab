import type { SleepResult } from '../types/sleep';
import { getRadarPoint, getStatusColor } from './radarGeometry';

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawCanvasStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  innerR: number
): void {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = '#FFE17D';
  ctx.fill();
  ctx.strokeStyle = '#8C6D3F';
  ctx.lineWidth = 2;
  ctx.stroke();
}

function renderCardCanvas(
  result: SleepResult,
  charImgElement: HTMLImageElement | null,
  typeImgElement: HTMLImageElement | null = null
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('2D canvas context unavailable.');
  }

  const bgGrad = ctx.createLinearGradient(0, 0, 0, 1350);
  bgGrad.addColorStop(0, '#D9CBF9');
  bgGrad.addColorStop(0.6, '#EFE8FF');
  bgGrad.addColorStop(1, '#F7D7C2');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1080, 1350);

  // Header
  ctx.fillStyle = '#4E382E';
  ctx.font = '800 34px NanumSquareRound, Noto Sans KR, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('JJo Lab (쪼랩)', 72, 92);

  drawRoundedRect(ctx, 756, 50, 252, 58, 29);
  ctx.fillStyle = '#FFFDF7';
  ctx.fill();
  ctx.strokeStyle = '#C9B5F5';
  ctx.lineWidth = 3;
  ctx.stroke();

  drawCanvasStar(ctx, 794, 79, 13, 6);
  ctx.fillStyle = '#4E382E';
  ctx.font = '800 25px NanumSquareRound, Noto Sans KR, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('LAB 01 · 수면', 900, 88);

  // Main Card
  drawRoundedRect(ctx, 64, 128, 952, 1132, 46);
  ctx.fillStyle = '#FFFDF7';
  ctx.fill();
  ctx.strokeStyle = '#DDD1F8';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Level & Score Row
  drawRoundedRect(ctx, 108, 166, 270, 54, 27);
  ctx.fillStyle = '#FFF6D6';
  ctx.fill();
  ctx.strokeStyle = '#E8C76A';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.fillStyle = '#6B5120';
  ctx.font = '800 25px NanumSquareRound, Noto Sans KR, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`MY LEVEL · ${result.tier.level}`, 243, 202);

  drawRoundedRect(ctx, 738, 166, 234, 54, 27);
  ctx.fillStyle = '#F2EAFF';
  ctx.fill();
  ctx.strokeStyle = '#D4C3F9';
  ctx.stroke();
  ctx.fillStyle = '#4E382E';
  ctx.font = '800 28px NanumSquareRound, Noto Sans KR, sans-serif';
  ctx.fillText(`${result.total} / 100점`, 855, 203);

  // Character Heading & Portrait
  ctx.textAlign = 'center';
  ctx.fillStyle = '#6E53AD';
  ctx.font = '800 23px NanumSquareRound, Noto Sans KR, sans-serif';
  ctx.fillText('당신의 캐릭터', 540, 246);

  const frameX = 395;
  const frameY = 264;
  const frameSize = 290;
  drawRoundedRect(ctx, frameX - 10, frameY - 10, frameSize + 20, frameSize + 20, 44);
  ctx.fillStyle = '#EFE6FF';
  ctx.fill();
  ctx.strokeStyle = '#D7C7FA';
  ctx.lineWidth = 4;
  ctx.stroke();

  if (charImgElement) {
    ctx.save();
    drawRoundedRect(ctx, frameX, frameY, frameSize, frameSize, 36);
    ctx.clip();
    ctx.drawImage(charImgElement, frameX, frameY, frameSize, frameSize);
    ctx.restore();
  } else {
    ctx.fillStyle = '#FAF6FF';
    drawRoundedRect(ctx, frameX, frameY, frameSize, frameSize, 36);
    ctx.fill();
    drawCanvasStar(ctx, 540, frameY + frameSize / 2, 72, 34);
  }

  // Character Name -> Tier Badge -> Description
  ctx.fillStyle = '#4E382E';
  ctx.font = '800 44px NanumSquareRound, Noto Sans KR, sans-serif';
  ctx.fillText(result.tier.characterName, 540, 616);

  drawRoundedRect(ctx, 400, 636, 280, 46, 23);
  ctx.fillStyle = '#F4EEFF';
  ctx.fill();
  ctx.strokeStyle = '#D8CAF8';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#5D4398';
  ctx.font = '800 25px NanumSquareRound, Noto Sans KR, sans-serif';
  ctx.fillText(result.tier.name, 540, 667);

  ctx.fillStyle = '#76617B';
  ctx.font = '700 25px NanumSquareRound, Noto Sans KR, sans-serif';
  ctx.fillText(result.tier.description, 540, 723);

  // Sleep Type Banner
  drawRoundedRect(ctx, 108, 754, 864, 108, 26);
  ctx.fillStyle = '#F8F3FF';
  ctx.fill();
  ctx.strokeStyle = '#E0D3FA';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  if (typeImgElement) {
    const thumbX = 124;
    const thumbY = 770;
    const thumbSize = 76;
    ctx.save();
    drawRoundedRect(ctx, thumbX, thumbY, thumbSize, thumbSize, 18);
    ctx.clip();
    ctx.drawImage(typeImgElement, thumbX, thumbY, thumbSize, thumbSize);
    ctx.restore();

    drawRoundedRect(ctx, thumbX, thumbY, thumbSize, thumbSize, 18);
    ctx.strokeStyle = '#D7C7FA';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#6E53AD';
    ctx.font = '800 20px NanumSquareRound, Noto Sans KR, sans-serif';
    ctx.fillText('내 수면 유형', 218, 795);

    ctx.fillStyle = '#4E382E';
    ctx.font = '800 31px NanumSquareRound, Noto Sans KR, sans-serif';
    ctx.fillText(result.sleepType.name, 218, 837);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#76617B';
    ctx.font = '700 22px NanumSquareRound, Noto Sans KR, sans-serif';
    ctx.fillText(result.sleepType.feature, 940, 835);
  } else {
    ctx.textAlign = 'left';
    ctx.fillStyle = '#6E53AD';
    ctx.font = '800 21px NanumSquareRound, Noto Sans KR, sans-serif';
    ctx.fillText('내 수면 유형', 142, 793);

    drawCanvasStar(ctx, 155, 827, 13, 6);
    ctx.fillStyle = '#4E382E';
    ctx.font = '800 32px NanumSquareRound, Noto Sans KR, sans-serif';
    ctx.fillText(result.sleepType.name, 180, 838);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#76617B';
    ctx.font = '700 23px NanumSquareRound, Noto Sans KR, sans-serif';
    ctx.fillText(result.sleepType.feature, 938, 836);
  }

  // 5-Axis Radar Chart on Card
  ctx.textAlign = 'center';
  ctx.fillStyle = '#6E53AD';
  ctx.font = '800 22px NanumSquareRound, Noto Sans KR, sans-serif';
  ctx.fillText('5가지 수면 습관 레이더 리포트 (각 20점 만점)', 540, 902);

  const rCx = 540;
  const rCy = 1086;
  const rMax = 94;

  [20, 15, 10, 5].forEach((lvl, idx) => {
    const r = (lvl / 20) * rMax;
    ctx.beginPath();
    result.breakdown.forEach((_, i) => {
      const pt = getRadarPoint(rCx, rCy, r, i);
      if (i === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    });
    ctx.closePath();
    ctx.fillStyle = idx % 2 === 0 ? '#FAF7FF' : '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#DFD4FA';
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  ctx.save();
  ctx.setLineDash([5, 5]);
  ctx.strokeStyle = '#E0D5FA';
  ctx.lineWidth = 1.8;
  result.breakdown.forEach((_, i) => {
    const pt = getRadarPoint(rCx, rCy, rMax, i);
    ctx.beginPath();
    ctx.moveTo(rCx, rCy);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  });
  ctx.restore();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#9D8BB4';
  ctx.font = '700 16px NanumSquareRound, Noto Sans KR, sans-serif';
  [5, 10, 15, 20].forEach((lvl) => {
    const y = rCy - (lvl / 20) * rMax + 5;
    ctx.fillText(String(lvl), rCx + 6, y);
  });

  const canvasDataPts = result.breakdown.map((item, i) =>
    getRadarPoint(rCx, rCy, (item.score / item.maxScore) * rMax, i)
  );
  const polyGrad = ctx.createLinearGradient(rCx - rMax, rCy - rMax, rCx + rMax, rCy + rMax);
  polyGrad.addColorStop(0, 'rgba(166, 136, 238, 0.38)');
  polyGrad.addColorStop(1, 'rgba(245, 169, 192, 0.30)');

  ctx.beginPath();
  canvasDataPts.forEach((pt, i) => {
    if (i === 0) ctx.moveTo(pt.x, pt.y);
    else ctx.lineTo(pt.x, pt.y);
  });
  ctx.closePath();
  ctx.fillStyle = polyGrad;
  ctx.fill();
  ctx.strokeStyle = '#8A6FD1';
  ctx.lineWidth = 4.5;
  ctx.lineJoin = 'round';
  ctx.stroke();

  canvasDataPts.forEach((pt, i) => {
    const colors = getStatusColor(result.breakdown[i]);
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 14, 0, Math.PI * 2);
    ctx.fillStyle = colors.halo;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 8.5, 0, Math.PI * 2);
    ctx.fillStyle = colors.dot;
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 3;
    ctx.stroke();
  });

  const canvasLabels: { x: number; nameY: number; scoreY: number; align: CanvasTextAlign }[] = [
    { x: 540, nameY: 944, scoreY: 972, align: 'center' },
    { x: 656, nameY: 1048, scoreY: 1078, align: 'left' },
    { x: 614, nameY: 1188, scoreY: 1218, align: 'left' },
    { x: 466, nameY: 1188, scoreY: 1218, align: 'right' },
    { x: 424, nameY: 1048, scoreY: 1078, align: 'right' },
  ];

  result.breakdown.forEach((item, i) => {
    const pos = canvasLabels[i];
    ctx.textAlign = pos.align;
    ctx.fillStyle = '#4E382E';
    ctx.font = '800 23px NanumSquareRound, Noto Sans KR, sans-serif';
    ctx.fillText(item.shortName, pos.x, pos.nameY);

    ctx.fillStyle = item.isWeakest ? '#C64B70' : item.isFull ? '#B57C14' : '#6E53AD';
    ctx.font = '800 22px NanumSquareRound, Noto Sans KR, sans-serif';
    ctx.fillText(`${item.score}점`, pos.x, pos.scoreY);
  });

  ctx.textAlign = 'center';
  ctx.fillStyle = '#76617B';
  ctx.font = '500 21px NanumSquareRound, Noto Sans KR, sans-serif';
  ctx.fillText('본 테스트는 웰니스 참고용이며 의학적 진단이 아닙니다.', 540, 1310);

  return canvas;
}

function loadImageForCanvas(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export async function downloadResultCard(result: SleepResult): Promise<void> {
  const [loadedCharImg, loadedTypeImg] = await Promise.all([
    loadImageForCanvas(result.tier.image),
    loadImageForCanvas(result.sleepType.image),
  ]);
  let dataUrl = '';

  try {
    const canvas = renderCardCanvas(result, loadedCharImg, loadedTypeImg);
    dataUrl = canvas.toDataURL('image/png');
  } catch {
    const fallbackCanvas = renderCardCanvas(result, null, null);
    dataUrl = fallbackCanvas.toDataURL('image/png');
  }

  const link = document.createElement('a');
  link.download = `jjolab-sleep-${result.total}.png`;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
