/* Small privacy notice. Informational only: it does not block any service. */
(function () {
  const KEY = "privacyNoticeSeen";
  try {
    if (localStorage.getItem(KEY)) return;
  } catch (err) {
    /* storage blocked: still show the notice */
  }

  const style = document.createElement("style");
  style.textContent =
    ".privacy-notice{position:fixed;left:16px;bottom:16px;z-index:1000;max-width:420px;display:flex;align-items:center;gap:16px;padding:14px 16px;background:#232625;color:#f1eee2;border-radius:16px;box-shadow:0 12px 32px rgba(0,0,0,.22);font-size:13px;line-height:1.5}" +
    ".privacy-notice p{margin:0;color:inherit;font-size:inherit}" +
    ".privacy-notice a{color:#e8dca8;text-decoration:underline}" +
    ".privacy-notice button{flex:none;border:0;border-radius:999px;padding:10px 18px;background:#faf8f1;color:#1c1f1d;font:600 13px inherit;font-family:inherit;cursor:pointer}" +
    "@media (max-width:600px){.privacy-notice{right:16px;max-width:none}" +
    "body:has(.privacy-notice) .facebook-chat-head,body:has(.privacy-notice) .to-top{display:none!important}}";
  document.head.appendChild(style);

  const bar = document.createElement("aside");
  bar.className = "privacy-notice";
  bar.setAttribute("aria-label", "Privacy notice");
  bar.innerHTML =
    '<p>This site uses third-party services. See our <a href="privacy.html">Privacy Policy</a>.</p>' +
    '<button type="button">Got it</button>';
  bar.querySelector("button").addEventListener("click", () => {
    try {
      localStorage.setItem(KEY, "1");
    } catch (err) {
      /* nothing to remember it with */
    }
    bar.remove();
  });
  document.body.appendChild(bar);
})();
