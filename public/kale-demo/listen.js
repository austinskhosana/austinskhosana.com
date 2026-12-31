// Listens for one spoken sentence with the browser's own speech recognition.
const Recognition = window.SpeechRecognition ?? window.webkitSpeechRecognition;

// onProblem gets "missing" (no speech support), "blocked" (no microphone) or "quiet" (nothing heard).
export function listener({onChange, onWords, onDone, onProblem}) {
  let session = null;

  function stop() {
    const ending = session;
    session = null;
    ending?.abort();
    onChange(false);
  }

  function toggle() {
    if (session) return session.stop();
    if (!Recognition) return onProblem('missing');
    const current = session = new Recognition();
    let speech = '', error = '';
    current.lang = 'en';
    current.interimResults = true;
    current.addEventListener('result', event => {
      if (session !== current) return;
      speech = [...event.results].map(result => result[0].transcript).join(' ');
      onWords(speech);
    });
    current.addEventListener('error', event => { error = event.error; });
    current.addEventListener('end', () => {
      if (session !== current) return;
      session = null;
      onChange(false);
      if (speech) onDone(speech);
      else onProblem(error && error !== 'no-speech' ? 'blocked' : 'quiet');
    });
    onChange(true);
    try {
      current.start();
    } catch {
      stop();
      onProblem('blocked');
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && session) stop();
  });
  return {toggle, stop};
}
