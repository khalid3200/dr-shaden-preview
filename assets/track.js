/*
 * أدوات القياس — Google Analytics 4 + Meta Pixel
 * ضع المعرّفات هنا عند إنشائها، ولا يُحمَّل أي سكربت خارجي ما دامت فارغة.
 * الأحداث المقيسة:
 *   - whatsapp_click  : كل ضغطة على زر واتساب (مع الصفحة والخدمة ومكان الزر)
 *   - Contact (Meta)  : نفس الضغطة كحدث قياسي في ميتا
 * مصدر الزيارة (utm_* / gclid / fbclid) يُحفظ لأول صفحة في الجلسة ويُرسل مع الحدث.
 */
(function () {
  var CONFIG = {
    GA4_ID: '',          // مثال: G-XXXXXXXXXX
    META_PIXEL_ID: ''    // مثال: 123456789012345
  };

  // حفظ مصدر الزيارة
  try {
    var q = new URLSearchParams(location.search), src = {};
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'gclid', 'fbclid'].forEach(function (k) {
      if (q.get(k)) src[k] = q.get(k);
    });
    if (Object.keys(src).length && !sessionStorage.getItem('ds_src')) sessionStorage.setItem('ds_src', JSON.stringify(src));
    if (!sessionStorage.getItem('ds_ref') && document.referrer) sessionStorage.setItem('ds_ref', document.referrer);
  } catch (e) {}

  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }

  if (CONFIG.GA4_ID) {
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + CONFIG.GA4_ID;
    document.head.appendChild(s);
    gtag('js', new Date()); gtag('config', CONFIG.GA4_ID);
  }
  if (CONFIG.META_PIXEL_ID) {
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0;
      t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', CONFIG.META_PIXEL_ID); fbq('track', 'PageView');
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="wa.me"]');
    if (!a) return;
    var src = {};
    try { src = JSON.parse(sessionStorage.getItem('ds_src') || '{}'); } catch (err) {}
    var data = {
      page: location.pathname,
      service: document.body.getAttribute('data-service') || '',
      placement: a.getAttribute('data-place') || ''
    };
    for (var k in src) data[k] = src[k];
    dataLayer.push(Object.assign({ event: 'whatsapp_click' }, data));
    if (CONFIG.GA4_ID) gtag('event', 'whatsapp_click', data);
    if (CONFIG.META_PIXEL_ID && window.fbq) fbq('track', 'Contact', { content_name: data.service || 'general' });
  }, true);
})();
