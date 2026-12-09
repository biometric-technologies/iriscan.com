/* Cookie consent and analytics for www.iriscan.com.
   Cloudflare Web Analytics sets no cookies and runs for everyone.
   Google Analytics:
   - visitors in the EU/EEA, the UK and Switzerland (and anyone whose time zone is unknown) are asked
     first, and GA loads only after "Accept";
   - everyone else gets GA from the first visit and a notice with "Opt out", as Google does on its
     own sites. The region is read from the browser's time zone, like the currency (currency.js). */
(function () {
  var GA_ID = 'G-YL74MQQ1SR';     // Google Analytics 4 measurement ID
  var CF_TOKEN = 'f89a9f45080e4acd8270363247924fef';  // Cloudflare Web Analytics site token
  var KEY = 'ck-consent';         // 'granted' | 'denied' | 'noticed'

  // EU and EEA (with outermost regions), the UK and Crown dependencies, Switzerland, and the
  // European microstates in their customs or currency areas.
  var ASK = /^(Europe\/(Amsterdam|Andorra|Athens|Belfast|Berlin|Bratislava|Brussels|Bucharest|Budapest|Busingen|Copenhagen|Dublin|Gibraltar|Guernsey|Helsinki|Isle_of_Man|Jersey|Lisbon|Ljubljana|London|Luxembourg|Madrid|Malta|Mariehamn|Monaco|Nicosia|Oslo|Paris|Prague|Riga|Rome|San_Marino|Sofia|Stockholm|Tallinn|Vaduz|Vatican|Vienna|Vilnius|Warsaw|Zagreb|Zurich)|Asia\/(Nicosia|Famagusta)|Atlantic\/(Azores|Canary|Faroe|Madeira|Reykjavik)|Arctic\/Longyearbyen|America\/(Cayenne|Guadeloupe|Marigot|Martinique|St_Barthelemy)|Indian\/(Mayotte|Reunion))$/;
  var tz = '';
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  var mustAsk = !tz || ASK.test(tz);

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); localStorage.removeItem('ck-ok'); } catch (e) {} }

  function addScript(src, attrs) {
    var s = document.createElement('script');
    s.async = true; s.src = src;
    for (var k in attrs) s.setAttribute(k, attrs[k]);
    document.head.appendChild(s);
  }

  if (CF_TOKEN) {
    addScript('https://static.cloudflareinsights.com/beacon.min.js', { 'defer': '', 'data-cf-beacon': JSON.stringify({ token: CF_TOKEN }) });
  }

  var gaLoaded = false;
  function loadGA() {
    if (!GA_ID || gaLoaded) return;
    gaLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
    gtag('js', new Date());
    gtag('config', GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    addScript('https://www.googletagmanager.com/gtag/js?id=' + GA_ID, {});
  }

  function clearGACookies() {
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (n.indexOf('_ga') === 0) {
        ['', '; domain=.iriscan.com', '; domain=www.iriscan.com'].forEach(function (d) {
          document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
        });
      }
    });
  }

  var bar = document.getElementById('ckbar');
  var yes = bar && document.getElementById('ckyes'), no = bar && document.getElementById('ckno');
  function show() { if (bar) bar.hidden = false; }
  function hide() { if (bar) bar.hidden = true; }

  // Outside the regions that require consent the same bar is a notice: "OK" and "Opt out".
  if (bar && !mustAsk) {
    var text = bar.querySelector('span');
    if (text) text.innerHTML = 'We use Google Analytics cookies to count visits. <a href="/privacy#cookies">Privacy</a>';
    bar.setAttribute('aria-label', 'Cookie notice');
    if (yes) yes.textContent = 'OK';
    if (no) no.textContent = 'Opt out';
  }

  if (bar) {
    if (yes) yes.onclick = function () { set(mustAsk ? 'granted' : 'noticed'); hide(); loadGA(); };
    if (no) no.onclick = function () {
      set('denied'); hide(); clearGACookies();
      if (gaLoaded) location.reload();
    };
  }

  var choice = get();
  if (mustAsk) {
    if (choice === 'granted') loadGA();
    else if (choice !== 'denied' && GA_ID) show();
  } else if (choice !== 'denied') {
    loadGA();
    if (choice !== 'granted' && choice !== 'noticed' && GA_ID) show();
  }

  // "Cookie settings" link in the footer reopens the bar
  var foot = document.querySelector('footer ul.foot-legal');
  if (foot && bar && GA_ID) {
    var li = document.createElement('li'), a = document.createElement('a');
    a.href = '#'; a.textContent = 'Cookie settings';
    a.onclick = function (e) { e.preventDefault(); show(); };
    li.appendChild(a); foot.insertBefore(li, foot.children[1] || null);
  }
})();
