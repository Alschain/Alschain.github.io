(function () {
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () {
        fallbackCopy(text);
      });
    }
    fallbackCopy(text);
  }

  function fallbackCopy(text) {
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
    } catch (e) {}
    document.body.removeChild(textarea);
  }

  function bindCopyIcon(link, value, defaultLabel) {
    link.removeAttribute('target');
    link.addEventListener('click', function (e) {
      e.preventDefault();
      copyText(value);
      link.setAttribute('aria-label', 'Copied:\u00A0' + value);
      link.classList.add('hint--always');
      clearTimeout(link._copyTimer);
      link._copyTimer = setTimeout(function () {
        link.classList.remove('hint--always');
        link.setAttribute('aria-label', defaultLabel);
      }, 1800);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.about-icons a[href^="#wechat-"]').forEach(function (link) {
      var wechatId = link.getAttribute('href').replace('#wechat-', '');
      var defaultLabel = link.getAttribute('aria-label') || ('WeChat:\u00A0' + wechatId);
      bindCopyIcon(link, wechatId, defaultLabel);
    });

    document.querySelectorAll('.about-icons a[href^="mailto:"]').forEach(function (link) {
      var email = link.getAttribute('href').replace(/^mailto:/i, '');
      var defaultLabel = link.getAttribute('aria-label') || email;
      bindCopyIcon(link, email, defaultLabel);
    });
  });
})();
