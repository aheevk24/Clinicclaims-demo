export function formatAuditConfidenceScore(score: number) {
  const percentage = score > 0 && score <= 1 ? score * 100 : score
  return `${Math.round(percentage)}%`
}
