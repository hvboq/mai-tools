/*
  ✦ - 85%
  ✦✦ - 90%
  ✦✦✦ - 93%
  ✦✦✦✦ - 95%
  ✦✦✦✦✦ - 97%
  ✦6 - 99%
  ✦7 - 100%
*/
const THRESHOLD = [0, 0.85, 0.9, 0.93, 0.95, 0.97, 0.99, 1];

export function determineDxStar(dxScoreRatio: number): number {
  for (let i = THRESHOLD.length - 1; i > 0; i--) {
    if (dxScoreRatio >= THRESHOLD[i]) {
      return i;
    }
  }
  return 0;
}

export function getDxStarText(index: number, displayZero = false): string {
  return displayZero ? `✦${index}` : index ? `✦${index}` : '';
}

// This function is only functional on recent play records page and single play record page!
export function calculateDetailedDxStar(row: HTMLElement) {
  const block = row.querySelector('.playlog_result_innerblock .playlog_score_block') as HTMLElement;
  if (!block) {
    return 0;
  }
  const dxScoreLabel = block.querySelector('.w_80');
  if (!dxScoreLabel) {
    // do nothing if this function is run more than once
    const cachedIdx = parseInt(block.dataset['dxStarIndex'], 10);
    return isNaN(cachedIdx) ? 0 : cachedIdx;
  }
  const scoreText = Array.from(block.childNodes)
    .filter((n) => n !== dxScoreLabel)
    .map((n) => n.textContent)
    .join('');
  const scoreSegments = scoreText
    .split('/')
    .map((t) => parseInt(t.replace(/,/g, '').trim(), 10));
  if (scoreSegments.length !== 2) {
    return 0;
  }
  const [playerDxScore, maxDxScore] = scoreSegments;
  if (isNaN(playerDxScore) || isNaN(maxDxScore) || maxDxScore <= 0) {
    return 0;
  }
  dxScoreLabel.remove();
  const dxScoreRatio = playerDxScore / maxDxScore;
  const dxStarIndex = determineDxStar(dxScoreRatio);
  block.dataset['dxStarIndex'] = String(dxStarIndex);
  const dxPct = (Math.floor((playerDxScore * 1000) / maxDxScore) / 10).toFixed(1);
  const dxStar = `✦${dxStarIndex} (${dxPct}%)`;
  const dxStarBlock = document.createElement('div');
  dxStarBlock.className = 'white p_r_5 f_15 f_l';
  dxStarBlock.append(dxStar);
  block.prepend(dxStarBlock);
  return dxStarIndex;
}
