/* 官网演示用的客户端副本：把 /api/* 和 /vufind/* 全部截住，回一份固定样例。
   书目、馆藏、借书单都是虚构的；界面本身还是 web/ 里那一套，没改一行。 */
(function () {
  var FIXED = new Date(2026, 9, 28, 15, 30, 0).getTime();
  var RealDate = Date;
  function D() {
    if (!(this instanceof D)) return new RealDate(FIXED).toString();
    if (!arguments.length) return new RealDate(FIXED);
    return new (Function.prototype.bind.apply(RealDate, [null].concat([].slice.call(arguments))))();
  }
  D.prototype = RealDate.prototype;
  D.now = function () { return FIXED; };
  D.parse = RealDate.parse; D.UTC = RealDate.UTC;
  window.Date = D;

  var SPOT = { lat: 31.230420, lng: 121.473700, label: '人民广场', src: 'addr' };

  var BOOKS = [
    { id: 'd1', title: '城市的褶皱', author: '林一舟', publisher: '上海译文出版社', year: '2024', isbn: '9787532790001', cover: 'cover:d1' },
    { id: 'd2', title: '慢船去北方', author: '周以南', publisher: '中信出版集团', year: '2023', isbn: '9787521700002', cover: 'cover:d2' },
    { id: 'd3', title: '街区的记忆', author: '陈望', publisher: '同济大学出版社', year: '2022', isbn: '9787560890003', cover: 'cover:d3' },
    { id: 'd4', title: '海上的房间', author: '苏木', publisher: '生活·读书·新知三联书店', year: '2024', isbn: '9787108000004', cover: 'cover:d4' }
  ];
  var MANUAL = { id: 'q:9787020000005', title: '巷口的图书馆', author: '沈砚', publisher: '人民文学出版社', year: '2023', isbn: '9787020000005', cover: 'cover:manual', adhoc: true };
  var COLOR = { d1: '#123644', d2: '#4a3628', d3: '#143e34', d4: '#482824', d5: '#1e2c46', d6: '#22424c', manual: '#382c22' };
  var CALLNO = 'I247.57/L623';
  var ROOM = '中文图书借阅室（二楼）';
  var HOLD = [
    ['静安区图书馆(天目中路)', '三楼中文图书区', 4, 3],
    ['静安区图书馆(新闸路)', '二楼外借处', 2, 1],
    ['上海图书馆淮海路馆', '中文图书借阅室（二楼）', 6, 4],
    ['虹口区图书馆（和平分馆）', '和平分馆借阅区', 1, 1]
  ];

  var VENUES = [
    { id: 'c52b9b58-2387-4962-a2b4-dbf3b1a6afcf', n: '上海图书馆淮海路馆', d: '上海图书馆（淮海路馆）', a: '淮海中路1555号', t: '021-64455555', z: '市级/专业', h: '周一:13:30-20:30\n周二-周日:9:00-20:30', lat: 31.207334, lng: 121.444753 },
    { id: '9fc49127-c456-436a-841e-181c014835f0', n: '上海图书馆东馆', d: '上海图书馆（东馆）', a: '迎春路300号（正门）、合欢路300号', t: '021-64455555', z: '市级/专业', h: '周一:13:30-20:30\n周二-周日:9:00-20:30', lat: 31.219183, lng: 121.546434 },
    { id: '3903cc61-c6e6-4328-9a19-df05e33f83c4', n: '静安区图书馆(新闸路)', d: '静安区图书馆（新闸路）', a: '新闸路1708号', t: '62530932', z: '静安区', h: '周二-周日:09:00-20:30', lat: 31.228935, lng: 121.445129 },
    { id: '6a129da3-1353-49ae-9a9c-a756af5097a6', n: '静安区图书馆(天目中路)', d: '静安区图书馆（天目中路）', a: '天目中路2号', t: '63072951', z: '静安区', h: '周二-周日:09:00-20:30', lat: 31.24834, lng: 121.472981 },
    { id: 'b906fd87-bd4b-4726-b651-6d221784fec1', n: '徐汇区图书馆（徐家汇书院）', d: '徐汇区图书馆（徐家汇书院）', a: '徐汇区漕溪北路158号', t: '64271320', z: '徐汇区', h: '周二-周日:9:00-21:00', lat: 31.191268, lng: 121.438126 },
    { id: 'fae8808f-e172-4854-9f17-d8b8c9da0968', n: '虹口区图书馆（和平分馆）', d: '虹口区图书馆（和平分馆）', a: '上海市虹口区大连路1391号（ 和平公园-5号门）', t: '021-63252946', z: '虹口区', h: '周一-周日:0:00-24:00', lat: 31.272442, lng: 121.503809 }
  ];

  var BORROW = [
    borrowItem(MANUAL, 0, HOLD[2]),
    borrowItem(MANUAL, 1, HOLD[3]),
    borrowItem(MANUAL, 2, HOLD[0]),
    borrowItem(BOOKS[1], 3, HOLD[3])
  ];
  function venue(name) {
    for (var i = 0; i < VENUES.length; i++) if (VENUES[i].n === name) return VENUES[i];
    return {};
  }
  function borrowItem(b, i, h) {
    var v = venue(h[0]);
    return {
      id: 'b0' + i, bookKey: 'i:' + b.isbn, title: b.title, author: b.author, isbn: b.isbn,
      branchKey: h[0], branch: v.d || h[0],
      callnos: [CALLNO], rooms: [h[1]], address: v.a || '', tel: v.t || '',
      lat: v.lat, lng: v.lng, addedAt: FIXED - 3600000 + i * 60000
    };
  }

  try {
    localStorage.setItem('shlib.shelf', JSON.stringify([MANUAL]));
    localStorage.setItem('shlib.spot', JSON.stringify(SPOT));
    localStorage.setItem('shlib.map', '0');
    localStorage.setItem('shlib.theme', 'dark');
    localStorage.setItem('shlib.covtips', '1');
    localStorage.setItem('shlib.ratings', JSON.stringify({
      ok: true,
      libs: { '9fc49127-c456-436a-841e-181c014835f0': { n: 3 }, 'c52b9b58-2387-4962-a2b4-dbf3b1a6afcf': { n: 2 }, 'b906fd87-bd4b-4726-b651-6d221784fec1': { n: 1 } },
      at: FIXED
    }));
  } catch (e) {}

  function holdingsHTML() {
    var out = '', seq = 100;
    HOLD.forEach(function (h) {
      var trs = '';
      for (var i = 0; i < h[2]; i++) {
        var on = i < h[3]; seq++;
        trs += '<tr class="holding-' + (on ? 'available' : 'unavailable') + '">' +
          '<td class="holding-field barcode">B' + String(seq).padStart(3, '0') + '</td>' +
          '<td class="holding-field callnumber">' + CALLNO + '</td>' +
          '<td class="holding-field loanType">普通外借</td>' +
          '<td class="holding-field availability"><span>' + (on ? '已归还' : '已借出') + '</span></td></tr>';
      }
      out += '<div class="branch"><h2>Branch: ' + h[0] + '</h2>' +
        '<div class="location-item"><h3>' + h[1] + '</h3><table>' + trs + '</table></div></div>';
    });
    return out;
  }
  var HOLD_HTML = holdingsHTML();
  var DATA_AT = Math.floor(FIXED / 1000);

  function json(obj) {
    return Promise.resolve(new Response(JSON.stringify(obj), { status: 200, headers: { 'Content-Type': 'application/json; charset=utf-8' } }));
  }
  function notfound() {
    return Promise.resolve(new Response('{}', { status: 404, headers: { 'Content-Type': 'application/json' } }));
  }
  function tab() {
    return Promise.resolve(new Response(HOLD_HTML, { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Data-At': String(DATA_AT) } }));
  }

  var realFetch = window.fetch;
  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    var path = url.replace(/^[a-z]+:\/\/[^/]+/i, '');
    var q = {};
    var qi = path.indexOf('?');
    if (qi >= 0) {
      path.slice(qi + 1).split('&').forEach(function (kv) { var p = kv.split('='); q[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || ''); });
      path = path.slice(0, qi);
    }
    if (path === '/api/config') {
      return json({
        version: '0.3.1', build: 'demo', bootId: 'demo', homepage: '',
        doulist_url: '', wish_url: '', readOnly: false,
        geocode: { provider: 'amap', hasKey: true, keyTail: '' },
        map: { hasKey: true, key: '', security: '', keyTail: '', hiddenByLan: false },
        venues: { total: VENUES.length, withCoord: VENUES.length, withAddress: 0 },
        features: { cycling: true, editions: true, search: true, isbn: true, versions: true, availability: true, borrow: true },
        lan: { enabled: false, active: false, local: true },
        availability: { enabled: false, domains: [], proxy: '', zlibBase: '', annaBase: '' }
      });
    }
    if (path === '/api/venues') return json({ venues: VENUES });
    if (path === '/api/doulist') {
      if (q.source === 'wish') return json({ name: '想读', books: [], empty: true, complete: true });
      return json({ name: '城市与记忆', books: BOOKS, empty: false, complete: true, fetchedAt: '2026-10-28 15:30' });
    }
    if (path === '/api/borrow') {
      if (init && (init.method || 'GET').toUpperCase() === 'POST') {
        try {
          var body = JSON.parse(init.body || '{}');
          if (body && body.items instanceof Array) BORROW = body.items;
        } catch (e) {}
      }
      return json({ items: BORROW, updatedAt: FIXED, readOnly: false, share: null });
    }
    if (path === '/api/search') return json({ resultCount: 1, records: [{ id: '999001', title: '城市的褶皱' }] });
    if (path === '/api/editions') return json({
      editions: [
        { isbn: '9787020100002', publisher: '人民文学出版社', year: '2019', same: true },
        { isbn: '9787544700003', publisher: '译林出版社', year: '2016', same: true },
        { isbn: '9787532700004', publisher: '上海译文出版社', year: '2012', same: true }
      ], total: 3
    });
    if (path === '/api/versions') return json({
      subjectId: '27614824',
      editions: [
        { isbn: '9787544700003', subjectId: '30291807', publisher: '译林出版社', year: '2016' },
        { isbn: '9787020100002', subjectId: '27089463', publisher: '人民文学出版社', year: '2019' },
        { isbn: '9787532700004', subjectId: '1016000', publisher: '上海译文出版社', year: '2012' }
      ],
      works: { url: 'https://book.douban.com/works/1100000', total: 24 },
      imprint: { publisher: '中信出版社', year: '2024' }, sure: true, fromCache: false
    });
    if (path === '/api/availability') return json({ found: false });
    if (path === '/api/cycling') {
      var dist = 2400;
      try {
        var a = (q.from || '0,0').split(',').map(Number), b = (q.to || '0,0').split(',').map(Number);
        var dlat = (b[1] - a[1]) * 111.32, dlng = (b[0] - a[0]) * 111.32 * Math.cos(a[1] * Math.PI / 180);
        dist = Math.round(Math.hypot(dlat, dlng) * 1250);
      } catch (e) {}
      return json({ minutes: Math.max(1, Math.round(dist / 200)), distance: dist });
    }
    if (path === '/api/geocode') return json({ lat: SPOT.lat, lng: SPOT.lng, label: q.q || '' });
    if (path === '/api/lan-qr') return json({ enabled: false, on: false });
    if (path === '/api/update-check') return json({ never: true });
    if (path === '/api/venues/geocode') return json({ ok: 0 });
    if (path === '/api/cover') return notfound();
    if (path === '/vufind/Record/') return tab();
    if (path.indexOf('/vufind/Record/') === 0) return tab();
    if (path.indexOf('/api/') === 0 || path.indexOf('/vufind/') === 0) return notfound();
    return realFetch.apply(this, arguments);
  };

  // 演示里点外链（上图/豆瓣、地图导航、拨号）不真跳走，原地给一句提示
  var toastTimer = null;
  function demoToast(msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    el.className = 'show';
    el.textContent = msg;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.className = ''; }, 2600);
  }
  document.addEventListener('click', function (e) {
    var t = e.target;
    var a = t && t.closest ? t.closest('a[href]') : null;
    if (a) {
      var href = a.getAttribute('href') || '';
      if (/^(https?:|tel:)/i.test(href)) {
        e.preventDefault();
        e.stopPropagation();
        demoToast(href.indexOf('tel:') === 0 ? '演示版不会真的拨号' : '演示版不打开外部页面');
      }
      return;
    }
    var call = t && t.closest ? t.closest('[data-act="call"]') : null;
    if (call) {
      e.preventDefault();
      e.stopPropagation();
      demoToast('演示版不会真的拨号');
    }
  }, true);

  function svgCover(key) {
    var b = key === 'manual' ? MANUAL : null;
    for (var i = 0; i < BOOKS.length && !b; i++) if (BOOKS[i].cover === key) b = BOOKS[i];
    b = b || MANUAL;
    var c = COLOR[key] || '#123644';
    var chars = b.title.split('');
    var ys = 84, step = Math.min(52, Math.floor(300 / Math.max(1, chars.length)));
    var txt = chars.map(function (ch, i) {
      return '<text x="40" y="' + (ys + i * step) + '" font-size="40" fill="#eef0f2" font-family="Microsoft YaHei, sans-serif">' + ch + '</text>';
    }).join('');
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="312" height="444" viewBox="0 0 312 444">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c + '"/><stop offset="1" stop-color="#0b1014"/></linearGradient></defs>' +
      '<rect width="312" height="444" fill="url(#g)"/>' + txt +
      '<text x="40" y="404" font-size="22" fill="#c9d2da" font-family="Microsoft YaHei, sans-serif">' + b.author + '</text></svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  // 嵌在官网里时，scrollIntoView 会连父页面一起滚；只让 iframe 自己滚
  if (window.top !== window.self) {
    Element.prototype.scrollIntoView = function () {
      var r = this.getBoundingClientRect();
      var pad = window.innerWidth < 760 ? 132 : 8;
      window.scrollTo(0, r.top + window.pageYOffset - pad);
    };
  }

  // 首屏先停在豆瓣书单第一本，别停在手动加的那本
  (function () {
    var pick = function () {
      var d1 = document.querySelector('.book[data-id="d1"]');
      if (!d1) return false;
      var active = document.querySelector('.book.active');
      if (!active || active.getAttribute('data-id') !== 'd1') d1.click();
      return true;
    };
    if (pick()) return;
    var mo = new MutationObserver(function () {
      if (pick()) mo.disconnect();
    });
    mo.observe(document.documentElement, { childList: true, subtree: true });
    setTimeout(function () { mo.disconnect(); }, 8000);
  })();

  // 封面走 <img src="/api/cover?u=cover:d1">：请求必然 404，赶在客户端的兜底之前换成内联封面
  document.addEventListener('error', function (e) {
    var img = e.target;
    if (!img || img.tagName !== 'IMG' || !img.getAttribute('data-fallback')) return;
    var src = img.getAttribute('src') || '';
    if (src.indexOf('/api/cover') !== 0) return;
    var u = '';
    try { u = decodeURIComponent(src.split('u=')[1] || ''); } catch (err) {}
    var key = (u.match(/cover:([\w-]+)/) || [])[1];
    img.removeAttribute('data-fallback');
    img.removeAttribute('data-alt');
    img.src = svgCover(key || 'd1');
  }, true);
})();
