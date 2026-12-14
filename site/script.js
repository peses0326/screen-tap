(() => {
  const button = document.getElementById('language');
  const metadata = document.querySelector('meta[name="description"]');
  let language;
  try { language = localStorage.getItem('screentap-language'); } catch {}
  language = language === 'en' || language === 'ko' ? language : (navigator.language.startsWith('ko') ? 'ko' : 'en');
  function translate() {
    document.documentElement.lang = language;
    document.querySelectorAll('[data-ko][data-en]').forEach(node => { node.innerHTML = node.dataset[language]; });
    button.textContent = language === 'ko' ? 'EN' : '한국어';
    button.setAttribute('aria-label', language === 'ko' ? 'Switch language to English' : '한국어로 전환');
    document.title = language === 'ko' ? 'ScreenTap — 맥 창 전환기 · Mac용 Alt+Tab 창 미리보기' : 'ScreenTap — Alt-Tab window switcher for Mac with previews';
    metadata.content = language === 'ko' ? '맥북에서도 Windows의 Alt+Tab처럼. 창마다 미리보기를 보여주는 무료 오픈소스 macOS 창 전환기.' : 'Like Alt+Tab on Windows, for your Mac: a free, open-source macOS window switcher with per-window previews.';
  }
  button.addEventListener('click', () => {
    language = language === 'ko' ? 'en' : 'ko';
    try { localStorage.setItem('screentap-language', language); } catch {}
    translate();
  });
  const windows = [...document.querySelectorAll('.demo-app')];
  let selected = 0;
  document.getElementById('try-tab').addEventListener('click', () => {
    windows[selected].classList.remove('selected');
    selected = (selected + 1) % windows.length;
    windows[selected].classList.add('selected');
    document.getElementById('demo-status').textContent = windows[selected].textContent + (language === 'ko' ? ' 선택됨' : ' selected');
  });
  translate();
})();
