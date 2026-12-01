/* ============================================================
   华疆印记 · 交互逻辑
   ============================================================ */
(function () {
  'use strict';

  const $  = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const writerOf = id => WRITERS.find(w => w.id === id);
  const coordOf = city => CITIES[city].coord;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  /* ---------------- STATE ---------------- */
  const state = {
    writers: new Set(WRITERS.map(w => w.id)),
    year: 'all',
    playing: false,
    playTimer: null,
    journey: false,
    journeyTimer: null,
    journeyOverride: null,
    selected: null,
    focus: null,
    view: { zoom: null, center: null },
    archiveId: 'auden'
  };

  let mainChart = null;
  let heroChart = null;

  /* ---------------- MAP REGISTERY ---------------- */
  echarts.registerMap('china', window.CHINA_GEO);

  const PALETTE = ['#EFE6D3','#E4EBE2','#F1E2D2','#E2E9EC','#F0E7D5','#E9E7DC'];
  const regions = window.CHINA_GEO.features.map((f, i) => ({
    name: f.properties.name,
    itemStyle: { areaColor: PALETTE[i % PALETTE.length] }
  }));

  const sizeFor = months => 9 + Math.sqrt(months) * 4.4;

  function visibleFootprints() {
    if (state.journeyOverride) return state.journeyOverride;
    return FOOTPRINTS.filter(fp =>
      state.writers.has(fp.writer) && (state.year === 'all' || fp.year === Number(state.year))
    );
  }

  function buildOption(fps) {
    const citiesSeen = new Set();
    const cityLabelData = [];
    fps.forEach(fp => {
      if (!citiesSeen.has(fp.city)) {
        citiesSeen.add(fp.city);
        cityLabelData.push({ name: fp.city, value: coordOf(fp.city) });
      }
    });

    const scatterData = fps.map(fp => {
      const w = writerOf(fp.writer);
      return {
        name: fp.city,
        value: [coordOf(fp.city)[0], coordOf(fp.city)[1], fp.months],
        fp: fp,
        itemStyle: {
          color: w.color,
          borderColor: '#FDFBF6',
          borderWidth: 1.4,
          shadowBlur: 12,
          shadowColor: w.color
        }
      };
    });

    const lineSeries = WRITERS.filter(w => state.writers.has(w.id) || state.journeyOverride).map(w => {
      const seq = fps.filter(fp => fp.writer === w.id);
      const pairs = [];
      for (let i = 0; i < seq.length - 1; i++) {
        pairs.push({ coords: [coordOf(seq[i].city), coordOf(seq[i + 1].city)] });
      }
      return {
        name: '路线-' + w.id,
        type: 'lines',
        coordinateSystem: 'geo',
        zlevel: 2,
        silent: true,
        polyline: false,
        effect: {
          show: state.playing || state.journey,
          period: 5,
          trailLength: 0.22,
          symbol: 'circle',
          symbolSize: 3.5,
          color: '#C9A227'
        },
        lineStyle: { color: w.color, width: 1.5, opacity: 0.5, curveness: 0.22, type: 'dashed' },
        data: pairs
      };
    });

    const glowData = state.selected
      ? [{ name: state.selected.city, value: coordOf(state.selected.city), itemStyle: { color: writerOf(state.selected.writer).color } }]
      : [];

    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'item',
        confine: true,
        backgroundColor: 'rgba(253,251,246,.97)',
        borderColor: 'rgba(22,50,79,.18)',
        borderWidth: 1,
        padding: [12, 16],
        extraCssText: 'box-shadow:0 12px 32px rgba(22,50,79,.16);border-radius:4px;',
        textStyle: { color: '#16324F', fontSize: 13 },
        formatter: function (p) {
          if (p.seriesName !== '足迹' || !p.data || !p.data.fp) return '';
          const fp = p.data.fp, w = writerOf(fp.writer);
          return '<div style="min-width:190px">' +
            '<div style="font-family:Songti SC,STSong,serif;font-size:19px;font-weight:700;margin-bottom:6px">' + esc(fp.city) + '</div>' +
            '<div style="display:flex;align-items:center;gap:7px;font-size:12.5px;color:#3C5570"><i style="width:9px;height:9px;border-radius:50%;background:' + w.color + '"></i>' + esc(w.name) + '</div>' +
            '<div style="font-size:12px;color:#6B7C8C;margin-top:6px">' + esc(fp.period) + '</div>' +
            '<div style="font-size:11.5px;color:#C9A227;margin-top:6px">停留约 ' + fp.months + ' 个月 · 点击查看详情</div>' +
            '</div>';
        }
      },
      geo: {
        map: 'china',
        roam: true,
        zoom: state.focus ? 2.5 : (state.view.zoom || 1.14),
        center: state.focus || state.view.center || undefined,
        scaleLimit: { min: 1, max: 7 },
        top: 26, bottom: 26, left: 20, right: 20,
        label: { show: false },
        itemStyle: {
          areaColor: '#EFE7D6',
          borderColor: 'rgba(22,50,79,.55)',
          borderWidth: 0.75,
          shadowColor: 'rgba(22,50,79,.09)',
          shadowBlur: 10
        },
        emphasis: {
          label: { show: true, color: '#16324F', fontSize: 10 },
          itemStyle: { areaColor: '#DFC79E' }
        },
        regions: regions
      },
      series: [
        {
          name: '城市名', type: 'scatter', coordinateSystem: 'geo', zlevel: 2, silent: true,
          symbolSize: 1, data: cityLabelData,
          itemStyle: { opacity: 0 },
          label: {
            show: true, formatter: '{b}', position: 'right', distance: 8,
            color: '#3C5570', fontSize: 10.5, fontWeight: 600
          }
        },
        ...lineSeries,
        {
          name: '足迹', type: 'scatter', coordinateSystem: 'geo', zlevel: 4,
          symbolSize: function (val) { return sizeFor(val[2]); },
          data: scatterData,
          emphasis: { scale: 1.45, itemStyle: { borderWidth: 2.5, shadowBlur: 20 } }
        },
        {
          name: '选中光晕', type: 'effectScatter', coordinateSystem: 'geo', zlevel: 5,
          silent: true, rippleEffect: { brushType: 'stroke', scale: 3.2, period: 4 },
          symbolSize: 14, data: glowData
        }
      ]
    };
  }

  function renderMap() {
    if (!mainChart) return;
    const fps = visibleFootprints();
    mainChart.setOption(buildOption(fps), { notMerge: true, lazyUpdate: false });
    $('#mapEmpty').hidden = fps.length !== 0;
  }

  function initMaps() {
    mainChart = echarts.init($('#mainMap'), null, { renderer: 'canvas' });
    mainChart.on('click', function (p) {
      if (p.seriesName === '足迹' && p.data && p.data.fp) showDetail(p.data.fp);
    });
    mainChart.on('georoam', function () {
      const g = mainChart.getOption().geo[0];
      if (g && !state.focus) { state.view.zoom = g.zoom; state.view.center = g.center; }
    });
    renderMap();

    /* 首页背景：淡线中国地图 + 光点 */
    heroChart = echarts.init($('#heroMap'), null, { renderer: 'canvas' });
    const heroCities = ['北平','上海','南京','武汉','长沙','重庆','昆明','中国香港'];
    heroChart.setOption({
      backgroundColor: 'transparent',
      geo: {
        map: 'china', roam: false, zoom: 1.1, silent: true,
        top: 10, bottom: 10, left: 10, right: 10,
        label: { show: false },
        itemStyle: { areaColor: 'rgba(22,50,79,.035)', borderColor: 'rgba(22,50,79,.55)', borderWidth: 0.9 }
      },
      series: [{
        type: 'effectScatter', coordinateSystem: 'geo', silent: true,
        symbolSize: 7, rippleEffect: { scale: 3.6, brushType: 'stroke', period: 5 },
        itemStyle: { color: '#B23A2E', shadowBlur: 8, shadowColor: '#B23A2E' },
        data: heroCities.map((c, i) => ({ name: c, value: coordOf(c), itemStyle: { color: i % 2 ? '#C9A227' : '#B23A2E' } }))
      }]
    });

    window.addEventListener('resize', () => { mainChart.resize(); heroChart.resize(); });
  }

  /* ---------------- HERO CAROUSEL ---------------- */
  function initCarousel() {
    const photos = $$('.stack-photo');
    const dots = $$('.stack-dots .dot');
    let idx = 0, timer = null;
    const go = n => {
      idx = (n + photos.length) % photos.length;
      photos.forEach((p, i) => p.classList.toggle('is-active', i === idx));
      dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
    };
    const play = () => { timer = setInterval(() => go(idx + 1), 4400); };
    dots.forEach(d => d.addEventListener('click', () => {
      clearInterval(timer); go(Number(d.dataset.dot)); play();
    }));
    play();
  }

  /* ---------------- WRITER CARDS ---------------- */
  function renderWriterCards() {
    const grid = $('#writersGrid');
    const order = ['auden','payne','empson','bertram'];
    grid.innerHTML = order.map((id, i) => {
      const w = writerOf(id);
      const cls = ['wc-a','wc-b','wc-c','wc-d'][i];
      return '<article class="writer-card ' + cls + '" style="--wc:' + w.color + '" data-writer="' + id + '">' +
        '<span class="wc-colorbar"></span>' +
        '<div class="wc-portrait"><img src="' + w.portrait + '" alt="' + esc(w.name) + ' 示意肖像" loading="lazy"></div>' +
        '<div class="wc-content">' +
          '<span class="wc-id">ARCHIVE 0' + (i + 1) + ' / ' + w.life + '</span>' +
          '<h3 class="wc-name">' + esc(w.name) + '</h3>' +
          '<p class="wc-en">' + esc(w.en) + '</p>' +
          '<p class="wc-meta">在华时间 ' + esc(w.cnTime) + ' · ' + esc(w.role) + '</p>' +
          '<p class="wc-quote">' + esc(w.quote) + '</p>' +
          '<span class="wc-link">进入作家档案 <span>→</span></span>' +
        '</div></article>';
    }).join('');
    $$('.writer-card', grid).forEach(card => card.addEventListener('click', () => openArchive(card.dataset.writer)));
  }

  /* ---------------- MAP CONTROLS ---------------- */
  function renderChips() {
    $('#writerChips').innerHTML = WRITERS.map(w =>
      '<button class="chip ' + (state.writers.has(w.id) ? '' : 'off') + '" style="--cc:' + w.color + '" data-writer="' + w.id + '">' +
      '<span class="swatch"></span>' + esc(w.name.split('·').pop()) + '</button>'
    ).join('');
    $$('#writerChips .chip').forEach(btn => btn.addEventListener('click', () => {
      const id = btn.dataset.writer;
      if (state.writers.has(id)) state.writers.delete(id); else state.writers.add(id);
      state.selected = null; stopJourney(); renderChips(); renderMap();
    }));
  }

  function renderLegend() {
    const box = $('#mapLegend');
    box.innerHTML = '<div class="legend-items">' + WRITERS.map(w =>
      '<span class="legend-item" style="--cc:' + w.color + '"><i></i>' + esc(w.name) + '</span>'
    ).join('') + '</div><span class="legend-tip">标记越大，停留越久</span>';
  }

  function renderCityList() {
    const cities = Array.from(new Set(FOOTPRINTS.map(f => f.city)));
    $('#cityList').innerHTML = cities.map(c => '<span>' + esc(c) + '</span>').join('');
  }

  function showDetail(fp) {
    state.selected = fp;
    const w = writerOf(fp.writer);
    $('#detailDefault').hidden = true;
    const box = $('#detailContent');
    box.hidden = false;
    box.innerHTML =
      '<button class="dc-back" id="dcBack">← 返回导览</button>' +
      '<div class="dc-top"><span class="dc-writer" style="--cc:' + w.color + '"><i></i>' + esc(w.name) + '</span>' +
      '<span class="dc-period">' + esc(fp.period) + ' · 停留约 ' + fp.months + ' 个月</span></div>' +
      '<h3 class="dc-city">' + esc(fp.city) + '</h3>' +
      '<p class="dc-en">' + esc(CITIES[fp.city].en) + '</p>' +
      '<div class="dc-photos">' + fp.photos.map(p =>
        '<img src="' + IMG + p + '" alt="' + esc(fp.city) + ' 相关历史影像（示意）" data-lb="' + IMG + p + '" data-cap="' + esc(fp.city + ' · 历史影像（示意）') + '">'
      ).join('') + '</div>' +
      '<div class="dc-block"><span class="dc-label">作家在该城市的经历</span><p>' + esc(fp.event) + '</p></div>' +
      '<div class="dc-block"><span class="dc-label">相关作品片段摘录</span><div class="dc-quote">' + esc(fp.excerpt) + '</div></div>' +
      '<div class="dc-block"><span class="dc-label">作品中对该城市的描写原文</span><div class="dc-original">' + esc(fp.cityText) + '</div></div>' +
      '<a class="dc-link" href="#archive" data-writer-link="' + w.id + '">查看 ' + esc(w.name) + ' 完整档案 →</a>';
    $('#dcBack').addEventListener('click', () => {
      state.selected = null; box.hidden = true; $('#detailDefault').hidden = false; renderMap();
    });
    $$('[data-writer-link]', box).forEach(a => a.addEventListener('click', () => openArchive(a.dataset.writerLink)));
    $$('[data-lb]', box).forEach(img => img.addEventListener('click', () => openLightbox(img.dataset.lb, img.dataset.cap)));
    renderMap();
  }

  /* ---------------- TIMELINE ---------------- */
  function initTimeline() {
    const slider = $('#yearSlider');
    const ticks = $('#yearTicks');
    ticks.innerHTML = Array.from({length: 9}, (_, i) => '<span data-year="' + (1937 + i) + '">' + (1937 + i) + '</span>').join('');

    const paint = () => {
      const v = Number(slider.value);
      slider.style.setProperty('--p', ((v - 1937) / 8 * 100) + '%');
      $$('#yearTicks span').forEach(s => s.classList.toggle('active', state.year !== 'all' && Number(s.dataset.year) === Number(state.year)));
    };
    const setYear = y => {
      state.year = y;
      $('#yearDisplay').innerHTML = y === 'all'
        ? '全时段 <span>1937 — 1945</span>'
        : '显示 <span>' + y + ' 年</span>';
      paint(); renderMap();
    };

    slider.addEventListener('input', () => { stopPlay(); stopJourney(); setYear(Number(slider.value)); });

    $('#playBtn').addEventListener('click', () => {
      stopJourney();
      if (state.playing) return;
      state.playing = true;
      let y = 1937;
      slider.value = y; setYear(y);
      state.playTimer = setInterval(() => {
        y++;
        if (y > 1945) y = 1937;
        slider.value = y; setYear(y);
      }, 1700);
    });
    $('#pauseBtn').addEventListener('click', stopPlay);
    $('#stopBtn').addEventListener('click', () => { stopPlay(); slider.value = 1937; setYear('all'); });
    $('#allYears').addEventListener('click', () => {
      stopPlay(); state.focus = null; state.view = { zoom: null, center: null }; setYear('all');
    });
    paint();
  }

  function stopPlay() {
    state.playing = false;
    if (state.playTimer) { clearInterval(state.playTimer); state.playTimer = null; }
    renderMap();
  }

  /* ---------------- 重走旅程 ---------------- */
  function startJourney() {
    stopPlay();
    state.focus = null;
    state.year = 'all';
    $('#yearDisplay').innerHTML = '重走旅程 <span>1937 — 1945</span>';
    $('#yearSlider').style.setProperty('--p', '0%');
    $$('#yearTicks span').forEach(s => s.classList.remove('active'));
    state.writers = new Set(WRITERS.map(w => w.id));
    renderChips();

    state.journey = true;
    state.journeyOverride = [];
    const hud = $('#journeyHud');
    hud.hidden = false;
    $('#hudStep').textContent = '启程 · 1937';
    $('#hudTitle').textContent = '自英国伦敦，跨海东来';
    $('#hudDesc').textContent = '四位作家先后经海路抵达中国香港、上海，由此进入战火中的中国。';
    renderMap();

    let i = 0;
    state.journeyTimer = setInterval(() => {
      if (i >= FOOTPRINTS.length) {
        clearInterval(state.journeyTimer);
        $('#hudStep').textContent = '旅程完成';
        $('#hudTitle').textContent = '八年 · 十座城市 · 四种见证';
        $('#hudDesc').textContent = '主要停留城市：昆明、重庆、上海、武汉、北平；旅程总时长 1937—1945 共 8 年。';
        state.journey = false;
        state.journeyOverride = null;
        renderMap();
        setTimeout(() => {
          hud.hidden = true;
          $('#yearDisplay').innerHTML = '全时段 <span>1937 — 1945</span>';
        }, 6000);
        return;
      }
      const fp = FOOTPRINTS[i];
      state.journeyOverride = FOOTPRINTS.slice(0, i + 1);
      const w = writerOf(fp.writer);
      $('#hudStep').textContent = '第 ' + String(i + 1).padStart(2, '0') + ' 站 / ' + FOOTPRINTS.length + ' · ' + fp.year;
      $('#hudTitle').textContent = fp.city + ' · ' + w.name;
      $('#hudDesc').textContent = fp.period + '｜' + fp.event;
      renderMap();
      i++;
    }, 620);
  }

  function stopJourney() {
    if (state.journeyTimer) { clearInterval(state.journeyTimer); state.journeyTimer = null; }
    state.journey = false;
    state.journeyOverride = null;
    $('#journeyHud').hidden = true;
    if (mainChart) renderMap();
  }

  /* ---------------- ARCHIVE ---------------- */
  function renderArchiveTabs() {
    $('#archiveTabs').innerHTML = WRITERS.map(w =>
      '<button class="archive-tab ' + (w.id === state.archiveId ? 'active' : '') + '" style="--tabc:' + w.color + '" data-writer="' + w.id + '" role="tab">' +
      '<i></i>' + esc(w.name) + '</button>'
    ).join('');
    $$('.archive-tab').forEach(b => b.addEventListener('click', () => openArchive(b.dataset.writer, false)));
  }

  function openArchive(id, scroll) {
    state.archiveId = id;
    if (scroll !== false) {
      $('#archive').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    renderArchiveTabs();
    renderArchiveBody();
  }

  function renderArchiveBody() {
    const w = writerOf(state.archiveId);
    $('#archiveBody').innerHTML =
      '<aside class="profile-card">' +
        '<div class="profile-photo"><img src="' + w.portrait + '" alt="' + esc(w.name) + ' 示意肖像"></div>' +
        '<div class="profile-info">' +
          '<h3>' + esc(w.name) + '</h3>' +
          '<p class="profile-en">' + esc(w.en) + '</p>' +
          '<div class="profile-rows">' +
            '<div><b>生卒年</b><span>' + esc(w.life) + '</span></div>' +
            '<div><b>国籍</b><span>' + esc(w.nationality) + '</span></div>' +
            '<div><b>职业</b><span>' + esc(w.role) + '</span></div>' +
            '<div><b>在华时间</b><span>' + esc(w.cnTime) + '</span></div>' +
          '</div>' +
          '<p class="profile-tagline">' + esc(w.tagline) + '</p>' +
        '</div>' +
      '</aside>' +
      '<div class="archive-main">' +
        '<div>' +
          '<h3 class="sub-head">在华足迹时间轴</h3>' +
          '<div class="vtimeline">' + w.timeline.map(t =>
            '<div class="vt-item" style="--vtc:' + w.color + '" data-city="' + esc(t.city) + '" data-writer="' + w.id + '">' +
              '<span class="vt-year">' + esc(t.year) + '</span>' +
              '<h4>' + esc(t.title) + '</h4>' +
              '<p>' + esc(t.desc) + '</p>' +
              '<span class="vt-jump">在地图上查看 ' + esc(t.city) + ' →</span>' +
            '</div>'
          ).join('') + '</div>' +
        '</div>' +
        '<div>' +
          '<h3 class="sub-head">代表作品</h3>' +
          '<div class="works-grid">' + w.works.map(bk =>
            '<article class="work-card">' +
              '<div class="book-cover ' + bk.cover + '"><span class="bc-en">' + esc(bk.en) + '</span><span class="bc-cn">' + esc(bk.title) + '</span><span class="bc-yr">' + esc(bk.year) + '</span></div>' +
              '<div><span class="work-meta">' + esc(bk.year) + ' · ' + esc(bk.en) + '</span>' +
                '<h4>' + esc(bk.title) + '</h4>' +
                '<p>' + esc(bk.intro) + '</p>' +
                '<p class="work-quote">' + esc(bk.core) + '</p>' +
                '<p class="work-value">学术价值：' + esc(bk.value) + '</p>' +
              '</div></article>'
          ).join('') + '</div>' +
        '</div>' +
        '<div>' +
          '<h3 class="sub-head">历史影像集</h3>' +
          '<div class="gallery-grid">' + w.gallery.map(g =>
            '<div class="gallery-item" data-lb="' + g.src + '" data-cap="' + esc(g.cap) + '"><img src="' + g.src + '" alt="' + esc(g.cap) + '" loading="lazy"><span>' + esc(g.cap) + '</span></div>'
          ).join('') + '</div>' +
        '</div>' +
      '</div>';

    $$('.vt-item', $('#archiveBody')).forEach(item => item.addEventListener('click', () => jumpToCity(item.dataset.city, item.dataset.writer)));
    $$('[data-lb]', $('#archiveBody')).forEach(el => el.addEventListener('click', () => openLightbox(el.dataset.lb, el.dataset.cap)));
  }

  function jumpToCity(city, writerId) {
    stopJourney(); stopPlay();
    state.writers = new Set(WRITERS.map(w => w.id));
    renderChips();
    state.year = 'all';
    $('#yearDisplay').innerHTML = '全时段 <span>1937 — 1945</span>';
    state.focus = coordOf(city);
    const fp = FOOTPRINTS.find(f => f.city === city && f.writer === writerId) || FOOTPRINTS.find(f => f.city === city);
    $('#map').scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => { if (fp) showDetail(fp); }, 620);
  }

  /* ---------------- LIGHTBOX ---------------- */
  function openLightbox(src, cap) {
    $('#lbImg').src = src;
    $('#lbCap').textContent = cap || '';
    $('#lightbox').hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    $('#lightbox').hidden = true;
    document.body.style.overflow = '';
  }

  /* ---------------- GSAP MOTION ---------------- */
  function initMotion() {
    if (typeof gsap === 'undefined') {
      $$('.reveal').forEach(el => { el.style.opacity = 1; el.style.transform = 'none'; });
      return;
    }
    gsap.registerPlugin(ScrollTrigger);

    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .from('.nav-pill', { y: -40, opacity: 0, duration: 0.8 })
      .from('.hero-kicker', { y: 20, opacity: 0, duration: 0.7 }, '-=0.4')
      .from('.hero-title', { y: 44, opacity: 0, duration: 0.9 }, '-=0.45')
      .from('.hero-sub, .hero-en', { y: 26, opacity: 0, duration: 0.7, stagger: 0.1 }, '-=0.6')
      .from('.hero-desc, .hero-actions, .hero-scroll', { y: 24, opacity: 0, duration: 0.7, stagger: 0.12 }, '-=0.5')
      .from('.hero-visual', { x: 60, opacity: 0, duration: 1.1 }, '-=1.0');

    gsap.utils.toArray('.reveal').forEach(el => {
      gsap.to(el, {
        opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
      });
    });

    gsap.from('.writer-card', {
      y: 46, opacity: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out',
      scrollTrigger: { trigger: '#writersGrid', start: 'top 85%', once: true }
    });
    gsap.from('.work-card', {
      y: 30, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
      scrollTrigger: { trigger: '#archiveBody', start: 'top 80%', once: true }
    });

    /* 逐字显现 */
    const scrub = $('.scrub-text');
    if (scrub) {
      const chars = scrub.textContent.trim().split('');
      scrub.innerHTML = chars.map(c => '<span>' + esc(c) + '</span>').join('');
      gsap.to($$('.scrub-text span'), {
        opacity: 1, stagger: { each: 0.02 }, ease: 'none',
        scrollTrigger: { trigger: scrub, start: 'top 80%', end: 'bottom 55%', scrub: true }
      });
    }

    /* 影像进入视口时放大、离开时淡出 */
    gsap.utils.toArray('.gallery-item img, .dc-photos img').forEach(img => {
      gsap.fromTo(img, { scale: 0.86, opacity: 0.55 }, {
        scale: 1, opacity: 1, duration: 1, ease: 'power2.out',
        scrollTrigger: { trigger: img, start: 'top 92%', end: 'bottom 20%', scrub: false, toggleActions: 'play none none reverse' }
      });
    });
  }

  /* ---------------- MISC UI ---------------- */
  function initUI() {
    $('#selectAll').addEventListener('click', () => {
      state.writers = new Set(WRITERS.map(w => w.id)); stopJourney(); renderChips(); renderMap();
    });
    $('#clearAll').addEventListener('click', () => {
      state.writers.clear(); stopJourney(); renderChips(); renderMap();
    });
    $('#journeyBtn').addEventListener('click', startJourney);
    $('#lbClose').addEventListener('click', closeLightbox);
    $('#lightbox').addEventListener('click', e => { if (e.target.id === 'lightbox') closeLightbox(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
    $('#backTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    const toggle = $('#navToggle');
    toggle.addEventListener('click', () => $('.nav-links').classList.toggle('open'));
    $$('.nav-links a').forEach(a => a.addEventListener('click', () => $('.nav-links').classList.remove('open')));

    /* 滚动高亮导航 */
    const links = $$('.nav-links a');
    const sections = ['home','about','map','archive'].map(id => document.getElementById(id));
    const obs = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + en.target.id));
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(s => s && obs.observe(s));
  }

  /* ---------------- BOOT ---------------- */
  document.addEventListener('DOMContentLoaded', () => {
    initMaps();
    initCarousel();
    renderWriterCards();
    renderChips();
    renderLegend();
    renderCityList();
    initTimeline();
    renderArchiveTabs();
    renderArchiveBody();
    initUI();
    initMotion();
    setTimeout(() => { mainChart.resize(); heroChart.resize(); }, 300);
  });
})();
