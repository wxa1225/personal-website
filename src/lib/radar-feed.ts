type DatedItem = { publishedAt: string | null; eventAt?: string; id: string }
/** Use an explicit event date (for example, a rule taking effect), otherwise publication. Never retrieval. */
export const newsDate = (item: DatedItem) => item.eventAt ?? item.publishedAt
export function recentPublication(item: DatedItem, issueDate: string) {
  const date = newsDate(item)
  if (!date) return false
  const days = (Date.parse(issueDate) - Date.parse(date)) / 86400000
  return days >= 0 && days <= 7
}
export function groupByPublication<T extends DatedItem>(items: T[]) {
  const groups = new Map<string, T[]>()
  for (const item of [...items].sort((a,b) => (newsDate(b) ?? '').localeCompare(newsDate(a) ?? ''))) {
    const date = newsDate(item) ?? '日期未注明'
    if (!groups.has(date)) groups.set(date, [])
    groups.get(date)!.push(item)
  }
  return [...groups].map(([date, items]) => ({ date, items }))
}
