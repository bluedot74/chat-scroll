const LOREM_WORDS = [
  "lorem", "ipsum", "dolor", "sit", "amet", "consectetur", "adipiscing", "elit",
  "sed", "do", "eiusmod", "tempor", "incididunt", "ut", "labore", "et", "dolore",
  "magna", "aliqua", "enim", "ad", "minim", "veniam", "quis", "nostrud",
  "exercitation", "ullamco", "laboris", "nisi", "aliquip", "ex", "ea", "commodo",
  "consequat", "duis", "aute", "irure", "in", "reprehenderit", "voluptate",
  "velit", "esse", "cillum", "eu", "fugiat", "nulla", "pariatur", "excepteur",
  "sint", "occaecat", "cupidatat", "non", "proident", "sunt", "culpa", "qui",
  "officia", "deserunt", "mollit", "anim", "id", "est", "laborum",
];

const randomWord = () => LOREM_WORDS[Math.floor(Math.random() * LOREM_WORDS.length)];
const randomDelay = () => Math.random() * 50 + 30;
const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export async function streamLoremResponse(
  onToken: (token: string) => void,
): Promise<void> {
  const length = Math.floor(Math.random() * 181) + 20;
  for (let i = 0; i < length; i++) {
    const token = i === 0 ? randomWord() : ` ${randomWord()}`;
    onToken(token);
    await sleep(randomDelay());
  }
}
