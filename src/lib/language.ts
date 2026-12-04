export interface LanguageDetection {
  isReliable: boolean;
  languages: { language: string; percentage: number }[];
}

export function proseSample(text: string): string {
  return text
    .split(/\s+/)
    .filter((word) => word !== '' && !isCodeToken(word))
    .join(' ');
}

export function couldBeEnglish(sample: string): boolean {
  const latin = sample.match(/[A-Za-z]/g)?.length ?? 0;
  const cjk = sample.match(/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/g)?.length ?? 0;
  return latin >= 3 && latin > cjk;
}

export function isEnglishDetection(result: LanguageDetection): boolean {
  const first = result.languages[0];
  return first !== undefined && first.language.startsWith('en') && (result.isReliable || first.percentage >= 80);
}

function isCodeToken(word: string): boolean {
  const token = word.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9.]+$/g, '').replace(/\.+$/, '');
  return (
    token !== '' &&
    (/[a-z][A-Z]/.test(token) ||
      /[A-Z]{2,}[a-z]/.test(token) ||
      token.includes('_') ||
      /[/\\]/.test(token) ||
      /\.[A-Za-z][A-Za-z0-9]*$/.test(token))
  );
}
