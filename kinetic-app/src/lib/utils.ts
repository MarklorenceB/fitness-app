export function calculateCalories(steps: number, weightKg: number = 70): number {
  return Math.round(steps * 0.04 * (weightKg / 70));
}

export function calculateDistance(steps: number, heightCm: number = 170): number {
  const strideLength = heightCm * 0.415 / 100;
  return parseFloat((steps * strideLength / 1000).toFixed(2));
}

export function getMotivationalMessage(progress: number): string {
  if (progress >= 100) return "You crushed it! Goal complete!";
  if (progress >= 80) return "Almost there! Keep pushing!";
  if (progress >= 60) return "Over halfway — you're on fire!";
  if (progress >= 40) return "Great momentum, keep going!";
  if (progress >= 20) return "Nice start! Build that streak!";
  return "Every step counts. Let's go!";
}

export function formatNumber(num: number): string {
  return num.toLocaleString();
}

export function getStreakEmoji(days: number): string {
  if (days >= 30) return "🏆";
  if (days >= 14) return "⚡";
  if (days >= 7) return "🔥";
  if (days >= 3) return "💪";
  return "🌱";
}
