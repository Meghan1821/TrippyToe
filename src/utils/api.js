const TIMEOUT = 100000;
const OFFLINE = 'Couldn’t reach TrippyToe’s AI. Check your connection and try again.';

/** Sends `body` to the Python backend. Throws an error with a message people can read. */
export const postJSON = (path, body) => call(path, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});

export const getJSON = (path) => call(path);

async function call(path, options) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT);
  try {
    const response = await fetch(path, { ...options, signal: controller.signal });
    const answer = await response.json();
    if (response.ok) return answer;
    // FastAPI puts a sentence here for errors we expect, and a list for a request it can't read
    throw new Error(typeof answer.detail === 'string' ? answer.detail : 'Something went wrong. Please try again.');
  } catch (error) {
    throw error instanceof TypeError || error instanceof SyntaxError || error.name === 'AbortError' ? new Error(OFFLINE) : error;
  } finally {
    clearTimeout(timer);
  }
}
