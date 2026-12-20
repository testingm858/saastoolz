// Until this date, view and like counts were saved through Prisma, which bumped
// `updatedAt` on every visit — so older values are visit times, not edit times.
const VIEWS_BUMPED_UPDATED_AT_UNTIL = new Date("2026-12-22T00:00:00Z");

export function blogModifiedAt(post: { updatedAt: Date; publishedAt: Date | null }): Date {
  if (post.updatedAt > VIEWS_BUMPED_UPDATED_AT_UNTIL || !post.publishedAt) return post.updatedAt;
  return post.publishedAt;
}
