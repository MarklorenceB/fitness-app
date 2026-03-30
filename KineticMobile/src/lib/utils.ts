export function calculateCalories(steps: number, weightKg: number = 70): number {
  return Math.round(steps * 0.04 * (weightKg / 70));
}

export function calculateDistance(steps: number, heightCm: number = 170): number {
  const strideLength = (heightCm * 0.415) / 100;
  return parseFloat(((steps * strideLength) / 1000).toFixed(2));
}

export function getMotivationalMessage(progress: number): string {
  if (progress >= 100) return 'You crushed it! Goal complete!';
  if (progress >= 80) return 'Almost there! Keep pushing!';
  if (progress >= 60) return "Over halfway \u2014 you're on fire!";
  if (progress >= 40) return 'Great momentum, keep going!';
  if (progress >= 20) return 'Nice start! Build that streak!';
  return "Every step counts. Let's go!";
}

export function formatNumber(num: number): string {
  return num.toLocaleString();
}

export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

export function getStreakEmoji(days: number): string {
  if (days >= 30) return '\u{1F3C6}';
  if (days >= 14) return '\u26A1';
  if (days >= 7) return '\u{1F525}';
  if (days >= 3) return '\u{1F4AA}';
  return '\u{1F331}';
}
