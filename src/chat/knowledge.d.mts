export type Fact = {
  id: string;
  title: string;
  path: string;
  text: string;
  tags: string;
  more: string;
  detail?: boolean;
};
export function makeGuide(site: unknown): Fact[];
export function matchGuide(
  records: Fact[],
  q: string,
  previous?: string,
): Fact | null;

export function restricted(q: string): boolean;
