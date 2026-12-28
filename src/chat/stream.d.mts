export function streamText(
  response: Response,
  update: (s: string) => void,
): Promise<string>;
