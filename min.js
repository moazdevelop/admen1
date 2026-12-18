(function () {
  const style = document.createElement('style');
  style.textContent = `
    :root {
      --dm-bg: #ffffff;
      --dm-surface: #f4f4f5;
      --dm-text: #18181b;
      --dm-border: #e4e4e7;
    }

    html.dark-mode {
      --dm-bg: #121212;
      --dm-surface: #eee6e6;
      --dm-text: #f4f4f5;
      --dm-border: #2e2e32;
    }

    html.dark-mode,
    html.dark-mode body {
      background-color: var(--dm-bg) !important;
      color: var(--dm-text) !important;
    }

    html.dark-mode header,
    html.dark-mode nav,
    html.dark-mode footer,
    html.dark-mode section,
    html.dark-mode article,
    html.dark-mode aside,
    html.dark-mode main,
    html.dark-mode div,
    html.dark-mode form,
    html.dark-mode table,
    html.dark-mode th,
    html.dark-mode td {
      background-color: var(--dm-bg) !important;
      color: var(--dm-text) !important;
      border-color: var(--dm-border) !important;
    }

    html.dark-mode input,
    html.dark-mode textarea,
    html.dark-mode select,
    html.dark-mode button:not(#global-dark-toggle) {
      background-color: var(--dm-surface) !important;
      color: var(--dm-text) !important;
      border-color: var(--dm-border) !important;
    }

    html.dark-mode a {
      color: #60a5fa !important;
    }

    html.dark-mode img,
    html.dark-mode video {
      filter: brightness(0.88);
    }

    /* زر أعلى يمين الموقع (غير ثابت عند التمرير) */
    #global-dark-toggle {
      position: absolute;
      top: 16px;
      right: 16px;
      z-index: 9999;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: 1px solid #ccc;
      background-color: #18181b;
      color: #ffffff;
      font-size: 20px;
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.2s ease, background-color 0.2s ease;
    }

    #global-dark-toggle:hover {
      transform: scale(1.08);
    }

    html.dark-mode #global-dark-toggle {
      background-color: #fffefe;
      color: #101018;
      border-color: #444;
    }
  `;
  document.head.appendChild(style);

  if (localStorage.getItem('site-theme') === 'dark') {
    document.documentElement.classList.add('dark-mode');
  }

  window.addEventListener('DOMContentLoaded', () => {
    const btn = document.createElement('button');
    btn.id = 'global-dark-toggle';
    btn.setAttribute('aria-label', 'تبديل الوضع الليلي');

    const updateIcon = () => {
      const isDark = document.documentElement.classList.contains('dark-mode');
      btn.textContent = isDark ? '🌙' : '☀️';
    };

    updateIcon();

    btn.addEventListener('click', () => {
      document.documentElement.classList.toggle('dark-mode');
      const isDark = document.documentElement.classList.contains('dark-mode');
      localStorage.setItem('site-theme', isDark ? 'dark' : 'light');
      updateIcon();
    });

    document.body.appendChild(btn);
  });
})();