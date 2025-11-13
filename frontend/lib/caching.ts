export const revalidate = 60;

export function getCacheControl(maxAge: number = 60) {
  return `public, s-maxage=${maxAge}, stale-while-revalidate=${maxAge * 2}`;
}
