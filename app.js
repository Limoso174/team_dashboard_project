/* ==========================================================================
   CS2023 Curriculum Overview
   Renders the overview, charts, table and drill-down drawer from
   window.CS2023_DATA. No dependencies, no build step, works from file://.
   ========================================================================== */
(function () {
  'use strict';

  const DATA = window.CS2023_DATA;
  if (!DATA) {
    console.error('CS2023_DATA missing: data.js must load before app.js');
    return;
  }

  const AREAS = DATA.knowledgeAreas;
  const GROUPS = DATA.meta.groups;
  const STATS = DATA.meta.stats;
  const GROUP_INDEX = new Map(GROUPS.map((g, i) => [g.id, i]));
  const PDF_HREF = 'Computer%20Science%20Curricula%202023.pdf';

  /* ------------------------------------------------------------------ i18n */

  const I18N = {
    zh: {
      appTitle: 'CS2023 课程概览',
      appSub: 'Computer Science Curricula 2023',
      langSwitchLabel: '界面语言',
      themeToDark: '切换到深色模式',
      themeToLight: '切换到浅色模式',
      searchPlaceholder: '搜索领域 / 单元 / 课程…',
      filterLabel: '能力组',
      filterGroupAria: '按能力组筛选',
      snapshot: '静态快照 · 2023',
      reset: '重置',
      allGroups: '全部',

      overviewEyebrow: 'CS2023 · 数据总览',
      overviewTitle: 'CS2023 课程体系总览',
      overviewSub: '17 个知识领域、166 个知识单元与 1,328 个主题的规模、结构与分布。',
      kpiAria: '核心指标',
      boardAria: '图表区',

      kpiHours: '核心学时',
      kpiAreas: '知识领域',
      kpiUnits: '知识单元',
      kpiTopics: '一级主题',
      kpiOutcomes: '学习成果',
      kpiFiltered: '当前筛选',
      kpiAvgPerArea: '平均 {n} / 领域',
      kpiMost: '最多 {abbr} {n}',
      kpiTopicSplit: 'CS {cs} · KA {ka} · 非核心 {non}',
      kpiOutcomeEntries: '{n} 条成果',
      kpiGroups: '{n} 个能力组',
      unitArea: '个领域',
      unitUnit: '个单元',
      topicUnit: '个主题',
      hourUnit: '学时',

      footTotal: '合计 {n} 学时',
      footTotalFiltered: '当前筛选 {n} 学时 · 全量 {all} 学时',
      cardHoursTitle: '核心学时分布',
      cardHoursSub: '按学时排序，点击任意领域查看单元与课程。',
      metricAria: '学时口径',
      metricTotal: '总学时',
      cardShareTitle: '结构总览',
      cardShareSub: '花瓣按 CS / KA / 非核心主题比例分色，下方为能力组学时。',
      roseAria: '三色玫瑰图：{n} 个知识领域，CS {cs}、KA {ka}、非核心 {non} 个主题',
      byGroup: '按能力组',
      groupTotalNote: '合计 {n} 学时',
      shareFoot: '花瓣大小表示领域主题数，颜色按主题比例分配；悬停查看领域，点击下钻。共享学时在知识领域之间交叉计数。',

      cardTopicsTitle: '主题构成',
      cardTopicsSub: 'CS Core / KA Core / 非核心主题的占比。',
      legendCs: 'CS Core',
      legendKa: 'KA Core',
      legendNon: '非核心',

      cardScatterTitle: '领域画像',
      cardScatterSub: '横轴单元数，纵轴核心学时，气泡大小为主题数。',

      cardTableTitle: '知识领域明细',
      cardTableSub: '点击表头排序，点击任意行下钻。',
      colArea: '知识领域',
      colGroup: '能力组',
      colTotal: '合计',
      colUnits: '单元',
      colTopics: '主题',
      colOutcomes: '成果',
      colDensity: '学时 / 单元',
      tableCount: '{n} / {all} 个领域',
      sortAsc: '升序',
      sortDesc: '降序',
      empty: '当前筛选下没有数据',
      flagNoKa: '无 KA Core',
      flagIncluded: '含于 {abbr} 学时',
      flagNa: '—',

      dKpiCs: 'CS Core',
      dKpiKa: 'KA Core',
      dKpiTotal: '核心学时',
      dKpiUnits: '知识单元',
      dKpiTopics: '一级主题',
      dKpiOutcomes: '学习成果',
      dUnits: '知识单元',
      dUnitsHint: '点击单元展开主题分组',
      dCourses: '课程概览',
      dCoursesHint: 'CS2023 典型课程与上海交大对应',
      dNoCourses: '原报告未为该领域列出典型课程。',
      dSharedNote: '学时口径',
      dTopicsCs: 'CS Core 主题',
      dTopicsKa: 'KA Core 主题',
      dTopicsNon: '非核心主题',
      dOutcomeCount: '共 {n} 条学习成果',
      dTopicsCount: '{n} 个主题',
      page: '原报告 p.{n}',
      close: '关闭',

      searchHint: '回车打开第一个结果',
      srArea: '领域',
      srUnit: '单元',
      srCourse: '课程',
      srNoResult: '没有匹配的领域、单元或课程',

      footNote: '数据取自 ACM / IEEE-CS / AAAI《Computer Science Curricula 2023》。学时为课堂教学学时；共享学时在多个领域之间交叉计数，因此单个领域的学时不能直接相加比较。17 个领域的标注学时合计为 823。',
      openPdf: '原报告 PDF',
      metaDescription: 'CS2023 课程概览：17 个知识领域、166 个知识单元、1,328 个主题与 823 个核心学时的交互式数据总览。'
    },
    en: {
      appTitle: 'CS2023 Curriculum Overview',
      appSub: 'Computer Science Curricula 2023',
      langSwitchLabel: 'Interface language',
      themeToDark: 'Switch to dark mode',
      themeToLight: 'Switch to light mode',
      searchPlaceholder: 'Search area / unit / course…',
      filterLabel: 'Groups',
      filterGroupAria: 'Filter by ability group',
      snapshot: 'Static snapshot · 2023',
      reset: 'Reset',
      allGroups: 'All',

      overviewEyebrow: 'CS2023 · Curriculum data',
      overviewTitle: 'The CS2023 curriculum at a glance',
      overviewSub: 'Scale, structure, and distribution across 17 knowledge areas, 166 units, and 1,328 topics.',
      kpiAria: 'Key metrics',
      boardAria: 'Charts',

      kpiHours: 'Core hours',
      kpiAreas: 'Knowledge areas',
      kpiUnits: 'Knowledge units',
      kpiTopics: 'Top-level topics',
      kpiOutcomes: 'Learning outcomes',
      kpiFiltered: 'filtered',
      kpiAvgPerArea: '{n} avg / area',
      kpiMost: 'most: {abbr} {n}',
      kpiTopicSplit: 'CS {cs} · KA {ka} · non-core {non}',
      kpiOutcomeEntries: '{n} outcome entries',
      kpiGroups: '{n} groups',
      unitArea: 'areas',
      unitUnit: 'units',
      topicUnit: 'topics',
      hourUnit: 'hrs',

      footTotal: 'Total {n} hours',
      footTotalFiltered: 'Filtered {n} hours · full dataset {all} hours',
      cardHoursTitle: 'Core hours by area',
      cardHoursSub: 'Sorted by hours. Open any area for its units and courses.',
      metricAria: 'Hour measure',
      metricTotal: 'Total',
      cardShareTitle: 'Structure overview',
      cardShareSub: 'Petals split by CS / KA / non-core topics; group hours below.',
      roseAria: 'Three-color rose chart: {n} knowledge areas, CS {cs}, KA {ka}, non-core {non} topics',
      byGroup: 'By group',
      groupTotalNote: '{n} hrs total',
      shareFoot: 'Petal size encodes topics; color segments follow the topic mix. Hover an area, click to drill down. Shared hours are counted across knowledge areas.',

      cardTopicsTitle: 'Topic composition',
      cardTopicsSub: 'CS Core, KA Core, and non-core share of topics.',
      legendCs: 'CS Core',
      legendKa: 'KA Core',
      legendNon: 'Non-core',

      cardScatterTitle: 'Area profile',
      cardScatterSub: 'Units on X, core hours on Y, bubble size = topics.',

      cardTableTitle: 'Knowledge area detail',
      cardTableSub: 'Click a header to sort, click a row to drill down.',
      colArea: 'Knowledge area',
      colGroup: 'Group',
      colTotal: 'Total',
      colUnits: 'Units',
      colTopics: 'Topics',
      colOutcomes: 'Outcomes',
      colDensity: 'Hours / unit',
      tableCount: '{n} / {all} areas',
      sortAsc: 'ascending',
      sortDesc: 'descending',
      empty: 'No data under the current filter',
      flagNoKa: 'no KA core',
      flagIncluded: 'in {abbr} hours',
      flagNa: '—',

      dKpiCs: 'CS Core',
      dKpiKa: 'KA Core',
      dKpiTotal: 'Core hours',
      dKpiUnits: 'Knowledge units',
      dKpiTopics: 'Top-level topics',
      dKpiOutcomes: 'Learning outcomes',
      dUnits: 'Knowledge units',
      dUnitsHint: 'Click a unit to expand its topic groups',
      dCourses: 'Course overview',
      dCoursesHint: 'CS2023 model courses and SJTU equivalents',
      dNoCourses: 'The report lists no model courses for this area.',
      dSharedNote: 'Hour attribution',
      dTopicsCs: 'CS Core topics',
      dTopicsKa: 'KA Core topics',
      dTopicsNon: 'Non-core topics',
      dOutcomeCount: '{n} learning outcomes',
      dTopicsCount: '{n} topics',
      page: 'Report p.{n}',
      close: 'Close',

      searchHint: 'Enter opens the first result',
      srArea: 'Area',
      srUnit: 'Unit',
      srCourse: 'Course',
      srNoResult: 'No matching area, unit, or course',

      footNote: 'Data from ACM / IEEE-CS / AAAI Computer Science Curricula 2023. Hours are instructional hours; shared hours are counted across areas, so individual area figures cannot simply be added. The 17 areas\' labelled hours sum to 823.',
      openPdf: 'Original report (PDF)',
      metaDescription: 'CS2023 curriculum overview: an interactive data view covering 17 knowledge areas, 166 units, 1,328 topics, and 823 core hours.'
    }
  };

  /* ----------------------------------------------------------------- state */

  function readStore(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value === null ? fallback : value;
    } catch (e) {
      return fallback;
    }
  }

  function writeStore(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* private mode */ }
  }

  const state = {
    lang: readStore('cs2023dash:lang', 'zh') === 'en' ? 'en' : 'zh',
    groups: new Set(GROUPS.map((g) => g.id)),
    metric: 'total',
    sortKey: 'total',
    sortDir: -1,
    openArea: null,
    openUnit: null,
    kpiValues: {}
  };

  let lastFocus = null;
  let scatterWidth = 0;
  let langBusy = false;
  let themeBusy = false;
  let topbarHidden = false;
  let lastScrollY = 0;
  let topbarDownTravel = 0;

  /* ----------------------------------------------------------------- utils */

  const $ = (selector, root) => (root || document).querySelector(selector);
  const $$ = (selector, root) => Array.from((root || document).querySelectorAll(selector));

  function t(key, vars) {
    const dict = I18N[state.lang] || I18N.zh;
    let out = dict[key] != null ? dict[key] : (I18N.zh[key] != null ? I18N.zh[key] : key);
    if (vars) {
      Object.keys(vars).forEach((name) => {
        out = out.split('{' + name + '}').join(vars[name]);
      });
    }
    return out;
  }

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  const fmt = (n) => Number(n || 0).toLocaleString('en-US');

  function pct(part, whole, digits) {
    if (!whole) return '0%';
    const value = (part / whole) * 100;
    return (digits === 0 ? Math.round(value) : value.toFixed(1)) + '%';
  }

  function niceScale(max, count) {
    count = count || 4;
    if (!isFinite(max) || max <= 0) return { max: 10, step: 10, ticks: [0, 10] };
    const raw = max / count;
    const magnitude = Math.pow(10, Math.floor(Math.log10(raw)));
    const norm = raw / magnitude;
    const nice = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10;
    const step = nice * magnitude;
    const top = Math.ceil(max / step) * step;
    const ticks = [];
    for (let value = 0; value <= top + step * 1e-6; value += step) {
      ticks.push(Math.round(value * 100) / 100);
    }
    return { max: top, step: step, ticks: ticks };
  }

  function safeId(value) {
    return String(value == null ? '' : value).replace(/[^a-zA-Z0-9_-]/g, '_');
  }

  function cssEscape(value) {
    const text = String(value == null ? '' : value);
    if (window.CSS && typeof window.CSS.escape === 'function') return window.CSS.escape(text);
    return text.replace(/["\\]/g, '\\$&');
  }

  function motionReduced() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  const groupOf = (id) => GROUPS.find((group) => group.id === id) || GROUPS[0];
  const groupName = (group) => (state.lang === 'en' ? group.en : group.zh);
  const areaName = (area) => (state.lang === 'en' ? area.nameEn : area.nameZh);
  const areaAlt = (area) => (state.lang === 'en' ? area.nameZh : area.nameEn);
  const areaColor = (area) => 'var(--g-' + area.group + ')';

  /** Unit hour labels look like "2", "2 + 3 (AL)", "—", "Included in SEP hours". */
  function parseHours(label) {
    const raw = String(label == null ? '' : label).trim();
    if (!raw || raw === '—' || raw === '-' || raw === '–') {
      return { n: 0, shared: 0, na: true, raw: raw };
    }
    if (/included in/i.test(raw)) {
      return { n: 0, shared: 0, na: true, raw: raw, included: true };
    }
    const match = raw.match(/^(\d+(?:\.\d+)?)\s*(?:\+\s*(\d+(?:\.\d+)?))?/);
    if (!match) return { n: 0, shared: 0, na: true, raw: raw };
    return {
      n: Number(match[1]),
      shared: match[2] ? Number(match[2]) : 0,
      na: false,
      raw: raw
    };
  }

  function metricValue(area) {
    if (state.metric === 'cs') return area.hours.cs;
    if (state.metric === 'ka') return area.hours.ka;
    return area.hours.total;
  }

  function filteredAreas() {
    return AREAS.filter((area) => state.groups.has(area.group));
  }

  function totalsOf(list) {
    return list.reduce(
      (accumulator, area) => {
        accumulator.cs += area.hours.cs;
        accumulator.ka += area.hours.ka;
        accumulator.total += area.hours.total;
        accumulator.units += area.counts.units;
        accumulator.topics += area.counts.topics;
        accumulator.outcomes += area.counts.outcomes;
        accumulator.csTopics += area.counts.csTopics;
        accumulator.kaTopics += area.counts.kaTopics;
        accumulator.nonCoreTopics += area.counts.nonCoreTopics;
        return accumulator;
      },
      { cs: 0, ka: 0, total: 0, units: 0, topics: 0, outcomes: 0, csTopics: 0, kaTopics: 0, nonCoreTopics: 0 }
    );
  }

  const isFiltered = () => state.groups.size !== GROUPS.length;

  function animateNumber(element, from, to) {
    if (!element) return;
    if (motionReduced() || !isFinite(from) || from === to) {
      element.textContent = fmt(to);
      return;
    }
    const started = performance.now();
    const duration = 520;
    function frame(now) {
      if (!element.isConnected) return;
      const progress = Math.min(1, (now - started) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = fmt(Math.round(from + (to - from) * eased));
      if (progress < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* --------------------------------------------------------------- tooltip */

  const tooltipEl = $('#tooltip');
  let tipFrame = 0;
  let tipEvent = null;

  function showTip(html, event) {
    tooltipEl.innerHTML = html;
    tooltipEl.hidden = false;
    moveTip(event);
  }

  function moveTip(event) {
    if (tooltipEl.hidden || !event) return;
    const pad = 14;
    const rect = tooltipEl.getBoundingClientRect();
    let x = (event.clientX || 0) + pad;
    let y = (event.clientY || 0) + pad;
    if (x + rect.width > window.innerWidth - 8) x = (event.clientX || 0) - rect.width - pad;
    if (y + rect.height > window.innerHeight - 8) y = (event.clientY || 0) - rect.height - pad;
    tooltipEl.style.left = Math.max(8, x) + 'px';
    tooltipEl.style.top = Math.max(8, y) + 'px';
  }

  function queueTip(event) {
    tipEvent = event;
    if (tipFrame) return;
    tipFrame = requestAnimationFrame(() => {
      tipFrame = 0;
      moveTip(tipEvent);
    });
  }

  function hideTip() {
    tooltipEl.hidden = true;
  }

  /* ------------------------------------------------------- reveal on expand */

  /* The final height of an accordion is known before its open transition ends:
     the inner scroller still reports the full content height while collapsed.
     Measuring that lets the page start moving in the very next frame instead of
     waiting 260–700ms for the height animation to settle. */
  function panelContentHeight(panel) {
    const inner = panel.querySelector('.expand-inner');
    if (!inner) return panel.scrollHeight;
    return Math.max(inner.scrollHeight, panel.scrollHeight);
  }

  function revealExpanded(toggle, panel, scroller, offset) {
    if (!toggle || !panel) return;
    cancelReveal(panel);

    const height = panelContentHeight(panel);
    if (motionReduced()) {
      applyReveal(toggle, panel, scroller, offset, height);
      return;
    }

    if (height > 1) {
      panel._revealFrame = requestAnimationFrame(() => {
        panel._revealFrame = 0;
        if (!panel.isConnected || !toggle.isConnected || !panel.classList.contains('is-open')) return;
        applyReveal(toggle, panel, scroller, offset, height);
      });
      return;
    }

    // Extremely rare fallback (content not laid out yet): finish on the
    // transition's last frame, without the old 80ms polling loop.
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      cancelReveal(panel);
      applyReveal(toggle, panel, scroller, offset);
    };
    const onEnd = (event) => {
      if (event.target === panel && event.propertyName === 'grid-template-rows') finish();
    };
    panel._revealEnd = onEnd;
    panel.addEventListener('transitionend', onEnd);
    panel._revealTimer = setTimeout(finish, 340);
  }

  function applyReveal(toggle, panel, scroller, offset, contentHeight) {
    if (!panel.isConnected || !toggle.isConnected) return;
    const isWindow = scroller === window || !scroller;
    const viewTop = isWindow ? 0 : scroller.getBoundingClientRect().top;
    const viewBottom = isWindow ? window.innerHeight : scroller.getBoundingClientRect().bottom;
    const toggleBox = toggle.getBoundingClientRect();
    const topPad = offset || 0;
    const bottomPad = 16;

    // A sibling unit may be collapsing above this one. Discount only the
    // height that is still on screen: by the time this frame runs, the
    // collapse has already started, and subtracting its full content height
    // again would overshoot past the final position.
    let collapseShift = 0;
    $$('.expand.is-collapsing').forEach((other) => {
      if (other === panel) return;
      const box = other.getBoundingClientRect();
      if (box.height > 1 && box.bottom <= toggleBox.top + 1) {
        collapseShift -= box.height;
      }
    });

    const height = contentHeight && contentHeight > 1 ? contentHeight : panel.getBoundingClientRect().height;
    const regionTop = toggleBox.top + collapseShift;
    const regionBottom = regionTop + toggleBox.height + Math.max(0, height);
    const regionHeight = regionBottom - regionTop;
    const available = viewBottom - viewTop - topPad - bottomPad;

    if (regionHeight > available) {
      // The expanded content cannot fit on screen: align the label to the top.
      scrollRegion(scroller, regionTop - (viewTop + topPad));
      return;
    }
    if (regionTop >= viewTop + topPad && regionBottom <= viewBottom - bottomPad) {
      // It already fits: do not move the page.
      return;
    }
    let delta;
    if (regionTop < viewTop + topPad) {
      delta = regionTop - (viewTop + topPad);
    } else {
      delta = regionBottom - (viewBottom - bottomPad);
      if (regionTop - delta < viewTop + topPad) delta = regionTop - (viewTop + topPad);
    }
    scrollRegion(scroller, delta);
  }

  function cancelReveal(panel) {
    if (!panel) return;
    clearTimeout(panel._revealTimer);
    panel._revealTimer = null;
    if (panel._revealFrame) {
      cancelAnimationFrame(panel._revealFrame);
      panel._revealFrame = 0;
    }
    if (panel._revealEnd) {
      panel.removeEventListener('transitionend', panel._revealEnd);
      panel._revealEnd = null;
    }
  }

  function scrollRegion(scroller, delta) {
    if (!delta || Math.abs(delta) < 1) return;
    if (motionReduced()) {
      if (scroller === window || !scroller) window.scrollBy({ top: delta, behavior: 'auto' });
      else scroller.scrollBy({ top: delta, behavior: 'auto' });
      return;
    }

    const isWindow = scroller === window || !scroller;
    const start = isWindow ? window.scrollY : scroller.scrollTop;
    const distance = delta;
    // Snappier than the previous 240–520ms ramp, but still eased at both ends.
    const duration = Math.min(380, Math.max(170, Math.abs(distance) * 0.22));
    const started = performance.now();
    const token = ((isWindow ? window : scroller)._scrollToken || 0) + 1;
    (isWindow ? window : scroller)._scrollToken = token;

    const ease = (value) => 1 - Math.pow(1 - value, 3);
    function frame(now) {
      if ((isWindow ? window : scroller)._scrollToken !== token) return;
      const progress = Math.min(1, (now - started) / duration);
      const next = Math.round(start + distance * ease(progress));
      if (isWindow) window.scrollTo(0, next);
      else scroller.scrollTop = next;
      if (progress < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function clearRevealTimers(scope) {
    $$('.expand', scope).forEach((element) => cancelReveal(element));
  }

  /* ------------------------------------------------------------------ KPIs */

  function renderKpis(options) {
    options = options || {};
    const animate = options.animate !== false;
    const list = filteredAreas();
    const sum = totalsOf(list);
    const host = $('#kpis');
    const filteredTag = isFiltered()
      ? '<span class="kpi-tag">' + esc(t('kpiFiltered')) + '</span>'
      : '';

    const byGroup = GROUPS.map((group) => {
      const sub = list.filter((area) => area.group === group.id);
      return { group: group, areas: sub.length };
    }).filter((entry) => entry.areas > 0);

    const biggestUnits = list.slice().sort((a, b) => b.counts.units - a.counts.units)[0];
    const averageUnits = list.length ? sum.units / list.length : 0;

    const cards = [
      {
        key: 'hours',
        hero: true,
        label: t('kpiHours'),
        value: sum.total,
        unit: t('hourUnit'),
        extra: filteredTag,
        sub:
          '<span>CS Core ' + fmt(sum.cs) + '</span>' +
          '<span class="sep">·</span>' +
          '<span>KA Core ' + fmt(sum.ka) + '</span>',
        bar:
          '<div class="kpi-bar" aria-hidden="true">' +
          '<span style="width:' + (sum.total ? (sum.cs / sum.total) * 100 : 0) + '%;background:var(--cs)"></span>' +
          '<span style="width:' + (sum.total ? (sum.ka / sum.total) * 100 : 0) + '%;background:var(--ka)"></span>' +
          '</div>'
      },
      {
        key: 'areas',
        label: t('kpiAreas'),
        value: list.length,
        unit: t('unitArea'),
        sub: '<span>' + esc(t('kpiGroups', { n: byGroup.length })) + '</span>',
        bar: ''
      },
      {
        key: 'units',
        label: t('kpiUnits'),
        value: sum.units,
        unit: t('unitUnit'),
        sub:
          '<span>' + esc(t('kpiAvgPerArea', { n: averageUnits.toFixed(1) })) + '</span>' +
          (biggestUnits
            ? '<span class="sep">·</span><span>' + esc(t('kpiMost', { abbr: biggestUnits.abbr, n: fmt(biggestUnits.counts.units) })) + '</span>'
            : ''),
        bar: ''
      },
      {
        key: 'topics',
        label: t('kpiTopics'),
        value: sum.topics,
        unit: '',
        sub: '<span>' + esc(t('kpiTopicSplit', {
          cs: fmt(sum.csTopics),
          ka: fmt(sum.kaTopics),
          non: fmt(sum.nonCoreTopics)
        })) + '</span>',
        bar: ''
      },
      {
        key: 'outcomes',
        label: t('kpiOutcomes'),
        value: sum.outcomes,
        unit: '',
        sub: '<span>' + esc(t('kpiOutcomeEntries', { n: fmt(STATS.outcomeItems) })) + '</span>',
        bar: ''
      }
    ];

    host.innerHTML = cards.map((card) =>
      '<article class="kpi' + (card.hero ? ' kpi--hero' : '') + '">' +
      '<p class="kpi-label"><span>' + esc(card.label) + '</span>' + (card.extra || '') + '</p>' +
      '<p class="kpi-value"><b data-kpi-num="' + esc(card.key) + '" data-kpi-target="' + card.value + '">' +
      fmt(card.value) + '</b>' +
      (card.unit ? '<span class="unit">' + esc(card.unit) + '</span>' : '') +
      '</p>' +
      '<p class="kpi-sub">' + card.sub + '</p>' +
      (card.bar || '') +
      '</article>'
    ).join('');

    const previous = state.kpiValues || {};
    const next = {};
    $$('[data-kpi-num]', host).forEach((element) => {
      const key = element.dataset.kpiNum;
      const target = Number(element.dataset.kpiTarget);
      next[key] = target;
      const from = animate && isFinite(previous[key]) ? previous[key] : target;
      animateNumber(element, from, target);
    });
    state.kpiValues = next;
  }

  /* ------------------------------------------------------------------ bars */

  function renderBars(options) {
    options = options || {};
    const animate = options.animate !== false;
    const list = filteredAreas().slice().sort((a, b) => metricValue(b) - metricValue(a));
    const host = $('#hoursBars');
    const foot = $('#hoursFoot');

    const previous = new Map();
    if (animate) {
      $$('.bar-row', host).forEach((row) => {
        previous.set(row.dataset.area, row.getBoundingClientRect());
      });
    }

    if (!list.length) {
      host.innerHTML = '<div class="empty">' + esc(t('empty')) + '</div>';
      foot.textContent = '';
      return;
    }

    const max = Math.max.apply(null, list.map(metricValue));
    const scale = niceScale(max, 4);
    const stepPct = (scale.step / scale.max) * 100;

    const axis =
      '<div class="bars-axis" aria-hidden="true">' +
      '<span></span>' +
      '<div class="axis-track">' +
      scale.ticks.map((value) =>
        '<span style="left:' + (value / scale.max) * 100 + '%">' + fmt(value) + '</span>'
      ).join('') +
      '</div>' +
      '<span></span>' +
      '</div>';

    const rows = list.map((area) => {
      const value = metricValue(area);
      const width = scale.max ? (value / scale.max) * 100 : 0;
      const color = state.metric === 'cs'
        ? 'var(--cs)'
        : state.metric === 'ka'
          ? 'var(--ka)'
          : areaColor(area);
      return (
        '<button type="button" class="bar-row' + (state.openArea === area.id ? ' is-open' : '') + '"' +
        ' data-area="' + esc(area.id) + '"' +
        ' aria-label="' + esc(areaName(area) + ' ' + fmt(value) + ' ' + t('hourUnit')) + '">' +
        '<span class="bar-label"><span class="bl-abbr">' + esc(area.abbr) + '</span>' +
        '<span class="bl-name">' + esc(areaName(area)) + '</span></span>' +
        '<span class="bar-track" style="background-size:' + stepPct + '% 100%">' +
        '<span class="bar-fill" style="--c:' + color + ';width:' + width.toFixed(2) + '%"></span>' +
        '</span>' +
        '<span class="bar-value">' + fmt(value) + '</span>' +
        '</button>'
      );
    }).join('');

    host.innerHTML = axis + rows;

    if (animate && previous.size && !motionReduced()) {
      $$('.bar-row', host).forEach((row, index) => {
        const oldBox = previous.get(row.dataset.area);
        if (!oldBox) {
          row.classList.add('row-anim');
          row.style.setProperty('--i', index);
          return;
        }
        const newBox = row.getBoundingClientRect();
        const deltaY = oldBox.top - newBox.top;
        if (Math.abs(deltaY) > 1) {
          row.animate(
            [{ transform: 'translateY(' + deltaY + 'px)' }, { transform: 'none' }],
            { duration: 360, easing: 'cubic-bezier(.22,.68,0,1)' }
          );
        }
      });
    }

    const all = totalsOf(AREAS);
    const filteredSum = totalsOf(filteredAreas());
    foot.textContent = isFiltered()
      ? t('footTotalFiltered', { n: fmt(filteredSum.total), all: fmt(all.total) })
      : t('footTotal', { n: fmt(filteredSum.total) });

    $$('.bar-row', host).forEach((row) => {
      const area = AREAS.find((entry) => entry.id === row.dataset.area);
      row.addEventListener('click', () => openDrawer(area.id));
      row.addEventListener('mouseenter', (event) => {
        showTip(
          '<b>' + esc(areaName(area)) + '</b>' +
          '<div class="tt-row"><span>CS Core</span><span>' + fmt(area.hours.cs) + '</span></div>' +
          '<div class="tt-row"><span>KA Core</span><span>' + fmt(area.hours.ka) + '</span></div>' +
          '<div class="tt-row"><span>' + esc(t('colTotal')) + '</span><span>' + fmt(area.hours.total) + '</span></div>' +
          '<div class="tt-row"><span>' + esc(t('colUnits')) + '</span><span>' + fmt(area.counts.units) + '</span></div>',
          event
        );
      });
      row.addEventListener('mousemove', queueTip);
      row.addEventListener('mouseleave', hideTip);
    });
  }

  /* ------------------------------------------------------------- share card */

  function renderShare(options) {
    options = options || {};
    const list = filteredAreas();
    const sum = totalsOf(list);
    const topicTotals = list.reduce((acc, area) => {
      acc.cs += area.counts.csTopics;
      acc.ka += area.counts.kaTopics;
      acc.non += area.counts.nonCoreTopics;
      acc.total += area.counts.topics;
      return acc;
    }, { cs: 0, ka: 0, non: 0, total: 0 });
    const host = $('#rose');
    const legend = $('#shareLegend');
    const groupHost = $('#groupStack');
    host.classList.toggle('is-entering', options.animate !== false);
    const parts = GROUPS.map((group) => {
      const sub = list.filter((area) => area.group === group.id);
      return {
        group: group,
        count: sub.length,
        cs: sub.reduce((n, area) => n + area.hours.cs, 0),
        ka: sub.reduce((n, area) => n + area.hours.ka, 0)
      };
    }).filter((part) => part.count);

    if (!topicTotals.total) {
      host.innerHTML = '<div class="empty" style="min-height:150px;width:160px">' + esc(t('empty')) + '</div>';
      legend.innerHTML = '';
    } else {
      const petalsList = list
        .filter((area) => area.counts.topics > 0)
        .slice()
        .sort((a, b) => {
          const groupDelta = GROUP_INDEX.get(a.group) - GROUP_INDEX.get(b.group);
          return groupDelta || b.counts.topics - a.counts.topics;
        });
      const count = petalsList.length;
      const step = 360 / count;
      const gap = count > 1 ? Math.min(2.4, step * 0.16) : 0;
      const span = count > 1 ? step - gap : 359.99;
      const rIn = 30;
      const rOut = 86;
      const maxTopics = petalsList.reduce((n, area) => Math.max(n, area.counts.topics), 0) || 1;
      const radiusOf = (value) => rIn + (rOut - rIn) * Math.sqrt(Math.max(0, value) / maxTopics);
      const point = (radius, angle) => {
        const rad = (angle - 90) * Math.PI / 180;
        return (90 + radius * Math.cos(rad)).toFixed(2) + ' ' +
          (90 + radius * Math.sin(rad)).toFixed(2);
      };
      const ring = (inner, outer, start, end) => {
        const large = end - start > 180 ? 1 : 0;
        return 'M' + point(outer, start) +
          ' A' + outer + ' ' + outer + ' 0 ' + large + ' 1 ' + point(outer, end) +
          ' L' + point(inner, end) +
          ' A' + inner + ' ' + inner + ' 0 ' + large + ' 0 ' + point(inner, start) + ' Z';
      };

      const petals = petalsList.map((area, index) => {
        const start = -90 + index * step + gap / 2;
        const end = start + span;
        const outer = radiusOf(area.counts.topics);
        const total = area.counts.topics || 1;
        const segments = [
          { value: area.counts.csTopics, fill: 'var(--cs)' },
          { value: area.counts.kaTopics, fill: 'var(--ka)' },
          { value: area.counts.nonCoreTopics, fill: 'var(--non)' }
        ];
        let cursor = rIn;
        const thickness = outer - rIn;
        const paths = segments.map((segment) => {
          const next = cursor + thickness * (segment.value / total);
          const path = next - cursor > 0.001
            ? '<path d="' + ring(cursor, next, start, end) + '" fill="' + segment.fill + '"/>'
            : '';
          cursor = next;
          return path;
        }).join('');
        return '<g class="rose-petal" data-area="' + esc(area.id) + '">' + paths + '</g>';
      }).join('');

      host.innerHTML =
        '<svg viewBox="0 0 180 180" role="img" aria-label="' +
        esc(t('roseAria', {
          n: count,
          cs: fmt(topicTotals.cs),
          ka: fmt(topicTotals.ka),
          non: fmt(topicTotals.non)
        })) + '">' +
        petals +
        '</svg>' +
        '<div class="rose-center"><b>' + fmt(topicTotals.total) + '</b><span>' + esc(t('topicUnit')) + '</span></div>';

      $$('.rose-petal', host).forEach((petal) => {
        const area = AREAS.find((entry) => entry.id === petal.dataset.area);
        petal.addEventListener('click', () => openDrawer(area.id));
        petal.addEventListener('mouseenter', (event) => {
          showTip(
            '<b>' + esc(areaName(area)) + '</b>' +
            '<div class="tt-row"><span>CS Core</span><span>' + fmt(area.counts.csTopics) + '</span></div>' +
            '<div class="tt-row"><span>KA Core</span><span>' + fmt(area.counts.kaTopics) + '</span></div>' +
            '<div class="tt-row"><span>' + esc(t('legendNon')) + '</span><span>' + fmt(area.counts.nonCoreTopics) + '</span></div>' +
            '<div class="tt-row"><span>' + esc(t('colTotal')) + '</span><span>' + fmt(area.counts.topics) + '</span></div>' +
            '<div class="tt-row"><span>' + esc(t('colUnits')) + '</span><span>' + fmt(area.counts.units) + '</span></div>',
            event
          );
        });
        petal.addEventListener('mousemove', queueTip);
        petal.addEventListener('mouseleave', hideTip);
      });

      legend.innerHTML = [
        { cls: 'dot--cs', name: 'CS Core', value: topicTotals.cs },
        { cls: 'dot--ka', name: 'KA Core', value: topicTotals.ka },
        { cls: 'dot--non', name: t('legendNon'), value: topicTotals.non }
      ].map((entry) =>
        '<li><span class="dot ' + entry.cls + '"></span>' +
        '<span class="sl-name">' + esc(entry.name) + '</span>' +
        '<span class="sl-pct">' + pct(entry.value, topicTotals.total, 0) + '</span></li>'
      ).join('');
    }

    $('#groupTotalNote').textContent = t('groupTotalNote', { n: fmt(sum.total) });

    if (!parts.length || !sum.total) {
      groupHost.innerHTML = '';
      return;
    }

    const groupMax = Math.max.apply(null, parts.map((part) => part.cs + part.ka)) || 1;
    groupHost.innerHTML = parts.map((part, index) => {
      const total = part.cs + part.ka;
      const width = (total / groupMax) * 100;
      const csWidth = total ? (part.cs / total) * 100 : 0;
      return (
        '<div class="g-row row-anim" style="--i:' + index + '">' +
        '<span class="g-name"><i style="background:' + part.group.color + '"></i><span>' +
        esc(groupName(part.group)) + '</span></span>' +
        '<span class="g-bar" title="' + esc(groupName(part.group) + ' CS ' + fmt(part.cs) + ' / KA ' + fmt(part.ka)) + '">' +
        '<span class="g-cs" style="left:0;width:' + ((width * csWidth) / 100).toFixed(2) + '%"></span>' +
        '<span class="g-ka" style="left:' + ((width * csWidth) / 100).toFixed(2) + '%;width:' +
        (width - (width * csWidth) / 100).toFixed(2) + '%"></span>' +
        '</span>' +
        '<span class="g-val">' + fmt(total) + '</span>' +
        '</div>'
      );
    }).join('');
  }

  /* ---------------------------------------------------------- topic rows */

  function renderTopicRows(options) {
    options = options || {};
    const animate = options.animate !== false;
    const list = filteredAreas().slice().sort((a, b) => b.counts.topics - a.counts.topics);
    const host = $('#topicRows');

    if (!list.length) {
      host.innerHTML = '<div class="empty">' + esc(t('empty')) + '</div>';
      return;
    }

    host.innerHTML = list.map((area, index) => {
      const cs = area.counts.csTopics;
      const ka = area.counts.kaTopics;
      const non = area.counts.nonCoreTopics;
      return (
        '<button type="button" class="topic-row' + (state.openArea === area.id ? ' is-open' : '') + '"' +
        (animate ? ' row-anim' : '') +
        ' style="--i:' + index + '" data-area="' + esc(area.id) + '"' +
        ' aria-label="' + esc(areaName(area) + ' · ' + t('dTopicsCount', { n: area.counts.topics })) + '">' +
        '<span class="tr-label"><span class="tr-abbr">' + esc(area.abbr) + '</span>' +
        '<span class="tr-name">' + esc(areaName(area)) + '</span></span>' +
        '<span class="topic-track">' +
        (cs ? '<span style="flex:' + cs + ' 1 0;background:var(--cs)"></span>' : '') +
        (ka ? '<span style="flex:' + ka + ' 1 0;background:var(--ka)"></span>' : '') +
        (non ? '<span style="flex:' + non + ' 1 0;background:var(--non)"></span>' : '') +
        '</span>' +
        '<span class="topic-total">' + fmt(area.counts.topics) + '</span>' +
        '</button>'
      );
    }).join('');

    $$('.topic-row', host).forEach((row) => {
      const area = AREAS.find((entry) => entry.id === row.dataset.area);
      row.addEventListener('click', () => openDrawer(area.id));
      row.addEventListener('mouseenter', (event) => {
        showTip(
          '<b>' + esc(areaName(area)) + '</b>' +
          '<div class="tt-row"><span>CS Core</span><span>' + fmt(area.counts.csTopics) + '</span></div>' +
          '<div class="tt-row"><span>KA Core</span><span>' + fmt(area.counts.kaTopics) + '</span></div>' +
          '<div class="tt-row"><span>' + esc(t('legendNon')) + '</span><span>' + fmt(area.counts.nonCoreTopics) + '</span></div>' +
          '<div class="tt-row"><span>' + esc(t('colTotal')) + '</span><span>' + fmt(area.counts.topics) + '</span></div>',
          event
        );
      });
      row.addEventListener('mousemove', queueTip);
      row.addEventListener('mouseleave', hideTip);
    });
  }

  /* -------------------------------------------------------------- scatter */

  function renderScatter() {
    const list = filteredAreas();
    const host = $('#scatter');
    if (!list.length) {
      host.innerHTML = '<div class="empty">' + esc(t('empty')) + '</div>';
      return;
    }

    const hostWidth = Math.max(300, Math.floor(host.clientWidth || 760));
    const W = Math.min(860, hostWidth);
    const H = W < 520 ? 320 : 360;
    const M = W < 520
      ? { top: 20, right: 18, bottom: 34, left: 42 }
      : { top: 22, right: 26, bottom: 38, left: 52 };
    scatterWidth = hostWidth;
    const innerW = W - M.left - M.right;
    const innerH = H - M.top - M.bottom;

    const xScale = niceScale(Math.max.apply(null, list.map((area) => area.counts.units)), 5);
    const yScale = niceScale(Math.max.apply(null, list.map((area) => area.hours.total)), 4);
    const maxTopics = Math.max.apply(null, list.map((area) => area.counts.topics)) || 1;

    const px = (value) => M.left + (value / xScale.max) * innerW;
    const py = (value) => M.top + innerH - (value / yScale.max) * innerH;
    const pr = (topics) => 5 + 12 * Math.sqrt(topics / maxTopics);

    const grid = yScale.ticks.map((value) =>
      '<line class="s-grid" x1="' + M.left + '" y1="' + py(value) + '" x2="' + (M.left + innerW) + '" y2="' + py(value) + '"/>'
    ).join('');
    const xGrid = xScale.ticks.map((value) =>
      '<line class="s-grid" x1="' + px(value) + '" y1="' + M.top + '" x2="' + px(value) + '" y2="' + (M.top + innerH) + '"/>'
    ).join('');

    const yLabels = yScale.ticks.map((value) =>
      '<text class="s-tick" x="' + (M.left - 10) + '" y="' + (py(value) + 4) + '" text-anchor="end">' + fmt(value) + '</text>'
    ).join('');
    const xLabels = xScale.ticks.map((value) =>
      '<text class="s-tick" x="' + px(value) + '" y="' + (M.top + innerH + 20) + '" text-anchor="middle">' + fmt(value) + '</text>'
    ).join('');

    const labeled = list.filter((area) => W >= 520
      ? area.hours.total >= 55 || area.counts.units >= 16
      : area.hours.total >= 74 || area.counts.units >= 20);

    /* Some areas share identical coordinates (GIT and SPD are both 12 units and
       74 hours). Push bubbles apart just enough to be clickable, then draw a
       hairline back to the true coordinate so the reading stays honest. */
    const points = list.map((area, index) => ({
      area: area,
      r: pr(area.counts.topics),
      tx: px(area.counts.units),
      ty: py(area.hours.total),
      x: px(area.counts.units),
      y: py(area.hours.total),
      index: index
    }));

    const GAP = 2.5;
    for (let iteration = 0; iteration < 160; iteration += 1) {
      let moved = false;
      for (let i = 0; i < points.length; i += 1) {
        for (let j = i + 1; j < points.length; j += 1) {
          const p = points[i];
          const q = points[j];
          let dx = q.x - p.x;
          let dy = q.y - p.y;
          let distance = Math.sqrt(dx * dx + dy * dy);
          const needed = p.r + q.r + GAP;
          if (distance >= needed) continue;
          if (distance < 0.001) {
            const angle = (p.index * 2.399963) % (Math.PI * 2);
            dx = Math.cos(angle);
            dy = Math.sin(angle);
            distance = 1;
          }
          const push = (needed - distance) / 2;
          const ux = (dx / distance) * push;
          const uy = (dy / distance) * push;
          p.x -= ux;
          p.y -= uy;
          q.x += ux;
          q.y += uy;
          moved = true;
        }
      }
      points.forEach((point) => {
        point.x = Math.min(W - point.r - 2, Math.max(point.r + 2, point.x));
        point.y = Math.min(H - point.r - 2, Math.max(point.r + 2, point.y));
      });
      if (!moved) break;
    }

    const leads = points
      .filter((point) => Math.abs(point.x - point.tx) > 1 || Math.abs(point.y - point.ty) > 1)
      .map((point) =>
        '<line class="s-lead" data-area="' + esc(point.area.id) + '"' +
        ' x1="' + point.tx.toFixed(1) + '" y1="' + point.ty.toFixed(1) +
        '" x2="' + point.x.toFixed(1) + '" y2="' + point.y.toFixed(1) + '"/>' +
        '<circle class="s-anchor" data-area="' + esc(point.area.id) + '"' +
        ' cx="' + point.tx.toFixed(1) + '" cy="' + point.ty.toFixed(1) + '" r="1.7"/>'
      ).join('');

    const bubbles = points.slice().sort((a, b) => b.r - a.r).map((point) => {
      const area = point.area;
      const showLabel = labeled.indexOf(area) !== -1;
      return (
        '<g class="s-bubble" data-area="' + esc(area.id) + '" style="--c:' + areaColor(area) + '" tabindex="0" role="button"' +
        ' aria-label="' + esc(areaName(area)) + '">' +
        '<circle cx="' + point.x.toFixed(1) + '" cy="' + point.y.toFixed(1) + '" r="' + point.r.toFixed(1) + '" fill="var(--c)" fill-opacity=".8"/>' +
        (showLabel
          ? '<text class="s-label" x="' + point.x.toFixed(1) + '" y="' + (point.y - point.r - 6).toFixed(1) + '" text-anchor="middle">' + esc(area.abbr) + '</text>'
          : '') +
        '</g>'
      );
    }).join('');

    host.innerHTML =
      '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(t('cardScatterTitle')) + '">' +
      grid + xGrid +
      '<line class="s-axis" x1="' + M.left + '" y1="' + (M.top + innerH) + '" x2="' + (M.left + innerW) + '" y2="' + (M.top + innerH) + '"/>' +
      '<line class="s-axis" x1="' + M.left + '" y1="' + M.top + '" x2="' + M.left + '" y2="' + (M.top + innerH) + '"/>' +
      yLabels + xLabels +
      '<g class="s-leads">' + leads + '</g>' + bubbles +
      '</svg>';

    const svg = host.querySelector('svg');

    $$('.s-bubble', host).forEach((bubbleGroup) => {
      const area = AREAS.find((entry) => entry.id === bubbleGroup.dataset.area);
      const setLead = (on) => {
        $$('.s-leads [data-area="' + cssEscape(area.id) + '"]', host).forEach((element) => {
          element.classList.toggle('is-hover', on);
        });
      };
      const enter = (event) => {
        svg.classList.add('has-hover');
        $$('.s-bubble', host).forEach((element) => element.classList.remove('is-hover'));
        bubbleGroup.classList.add('is-hover');
        setLead(true);
        showTip(
          '<b>' + esc(areaName(area)) + '</b>' +
          '<div class="tt-row"><span>' + esc(t('colUnits')) + '</span><span>' + fmt(area.counts.units) + '</span></div>' +
          '<div class="tt-row"><span>' + esc(t('colTotal')) + '</span><span>' + fmt(area.hours.total) + '</span></div>' +
          '<div class="tt-row"><span>' + esc(t('colTopics')) + '</span><span>' + fmt(area.counts.topics) + '</span></div>',
          event
        );
      };
      bubbleGroup.addEventListener('mouseenter', enter);
      bubbleGroup.addEventListener('mousemove', queueTip);
      bubbleGroup.addEventListener('mouseleave', () => {
        svg.classList.remove('has-hover');
        hideTip();
        setLead(false);
      });
      bubbleGroup.addEventListener('click', () => openDrawer(area.id));
      bubbleGroup.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openDrawer(area.id);
        }
      });
      bubbleGroup.addEventListener('focus', () => {
        svg.classList.add('has-hover');
        $$('.s-bubble', host).forEach((element) => element.classList.remove('is-hover'));
        bubbleGroup.classList.add('is-hover');
        setLead(true);
      });
      bubbleGroup.addEventListener('blur', () => {
        svg.classList.remove('has-hover');
        hideTip();
        setLead(false);
      });
    });

    const used = GROUPS.filter((group) => list.some((area) => area.group === group.id));
    $('#scatterLegend').innerHTML = used.map((group) =>
      '<li><span class="dot" style="background:' + group.color + '"></span>' + esc(groupName(group)) + '</li>'
    ).join('');
  }

  function maybeResizeScatter() {
    const host = $('#scatter');
    if (!host) return;
    if (Math.abs(host.clientWidth - scatterWidth) > 8) renderScatter();
  }

  /* ---------------------------------------------------------------- table */
  function sortAreas(list) {
    const key = state.sortKey;
    const direction = state.sortDir;
    const valueOf = (area) => {
      switch (key) {
        case 'name': return areaName(area);
        case 'group': return GROUP_INDEX.get(area.group);
        case 'cs': return area.hours.cs;
        case 'ka': return area.hours.ka;
        case 'total': return area.hours.total;
        case 'units': return area.counts.units;
        case 'topics': return area.counts.topics;
        case 'outcomes': return area.counts.outcomes;
        case 'density': return area.counts.units ? area.hours.total / area.counts.units : 0;
        default: return area.hours.total;
      }
    };
    return list.slice().sort((x, y) => {
      const vx = valueOf(x);
      const vy = valueOf(y);
      if (typeof vx === 'string') return vx.localeCompare(vy, state.lang === 'en' ? 'en' : 'zh') * direction;
      if (vx === vy) return x.abbr.localeCompare(y.abbr);
      return (vx - vy) * direction;
    });
  }

  function renderTable(options) {
    options = options || {};
    const animate = options.animate !== false;
    const list = sortAreas(filteredAreas());
    const body = $('#areaTableBody');
    const previous = new Map();
    if (animate) {
      $$('#areaTableBody tr[data-area]').forEach((row) => {
        previous.set(row.dataset.area, row.getBoundingClientRect());
      });
    }

    $('#tableCount').textContent = t('tableCount', { n: fmt(list.length), all: fmt(AREAS.length) });

    if (!list.length) {
      body.innerHTML = '<tr><td colspan="9"><div class="empty" style="border:0;min-height:100px">' + esc(t('empty')) + '</div></td></tr>';
    } else {
      body.innerHTML = list.map((area, index) => {
        const density = area.counts.units ? (area.hours.total / area.counts.units).toFixed(1) : t('flagNa');
        const noKa = area.hours.ka === 0;
        return (
          '<tr data-area="' + esc(area.id) + '"' +
          (state.openArea === area.id ? ' class="is-open"' : '') +
          (animate ? ' row-anim' : '') +
          ' style="--i:' + index + '" tabindex="0">' +
          '<td><div class="td-area"><span class="area-badge" style="--c:' + areaColor(area) + '">' + esc(area.abbr) + '</span>' +
          '<span class="area-names"><b>' + esc(areaName(area)) + '</b><small>' + esc(areaAlt(area)) + '</small></span></div></td>' +
          '<td class="col-group"><span class="group-pill" style="--c:' + groupOf(area.group).color + '"><i></i>' +
          esc(groupName(groupOf(area.group))) + '</span></td>' +
          '<td class="num">' + fmt(area.hours.cs) + '</td>' +
          '<td class="num' + (noKa ? ' warn-text' : '') + '">' + fmt(area.hours.ka) +
          (noKa ? '<span class="flag">' + esc(t('flagNoKa')) + '</span>' : '') + '</td>' +
          '<td class="num"><b>' + fmt(area.hours.total) + '</b></td>' +
          '<td class="num">' + fmt(area.counts.units) + '</td>' +
          '<td class="num">' + fmt(area.counts.topics) + '</td>' +
          '<td class="num col-outcomes">' + fmt(area.counts.outcomes) + '</td>' +
          '<td class="num col-density">' + density + '</td>' +
          '</tr>'
        );
      }).join('');
    }

    if (animate && previous.size && !motionReduced()) {
      $$('#areaTableBody tr[data-area]').forEach((row) => {
        const oldBox = previous.get(row.dataset.area);
        if (!oldBox) return;
        const newBox = row.getBoundingClientRect();
        const deltaY = oldBox.top - newBox.top;
        if (Math.abs(deltaY) > 1) {
          row.animate(
            [{ transform: 'translateY(' + deltaY + 'px)' }, { transform: 'none' }],
            { duration: 340, easing: 'cubic-bezier(.22,.68,0,1)' }
          );
        }
      });
    }

    $$('#areaTable thead th[data-sort]').forEach((th) => {
      const key = th.dataset.sort;
      const active = key === state.sortKey;
      if (active) {
        th.setAttribute('aria-sort', state.sortDir === 1 ? 'ascending' : 'descending');
      } else {
        th.removeAttribute('aria-sort');
      }
      const button = th.querySelector('button');
      if (!button) return;
      const label = button.querySelector('span');
      const text = label ? label.textContent : button.textContent.replace(/[▲▼]/g, '').trim();
      button.setAttribute(
        'title',
        text + ' · ' + (active ? (state.sortDir === 1 ? t('sortAsc') : t('sortDesc')) : t('sortDesc'))
      );
    });
  }

  function courseCardHtml(course) {
    const title = state.lang === 'en' ? course.titleEn : course.titleZh;
    const focus = state.lang === 'en' ? course.focusEn : course.focusZh;
    const sjtu = course.sjtu || [];
    return (
      '<article class="course-card">' +
      '<h4>' + esc(title) + '</h4>' +
      '<p>' + esc(focus) + '</p>' +
      (sjtu.length
        ? '<div class="course-sjtu">' + sjtu.map((item) => {
            const name = state.lang === 'en' ? item.nameEn : item.nameZh;
            const note = state.lang === 'en' ? item.noteEn : item.noteZh;
            return '<span title="' + esc(note || '') + '"><code>' + esc(item.code) + '</code>' + esc(name) + '</span>';
          }).join('') + '</div>'
        : '') +
      '</article>'
    );
  }

  /* --------------------------------------------------------------- units */

  function unitRowHtml(unit, area, prefix) {
    const cs = parseHours(unit.hours.csLabel);
    const ka = parseHours(unit.hours.kaLabel);
    const csText = cs.included
      ? t('flagIncluded', { abbr: area.abbr })
      : cs.na
        ? '—'
        : unit.hours.csLabel;
    const kaText = ka.included
      ? t('flagIncluded', { abbr: area.abbr })
      : ka.na
        ? '—'
        : unit.hours.kaLabel;
    const detailId = 'detail-' + safeId(prefix) + '-' + safeId(unit.id);

    return (
      '<div class="unit-row" data-unit="' + esc(unit.id) + '" data-area="' + esc(area.id) + '">' +
      '<button type="button" class="unit-btn" aria-expanded="false" aria-controls="' + detailId + '">' +
      '<span class="unit-main">' +
      '<span class="unit-name"><code>' + esc(unit.code) + '</code><b>' +
      esc(state.lang === 'en' ? unit.nameEn : unit.nameZh) + '</b></span>' +
      '<span class="unit-meta"><span>' + esc(t('dTopicsCount', { n: fmt(unit.counts.topics) })) + '</span>' +
      '<span>' + esc(t('colOutcomes')) + ' <b>' + fmt(unit.counts.outcomes) + '</b></span></span>' +
      '</span>' +
      '<span class="unit-hours">' +
      '<span class="uh"><span>CS</span><b>' + esc(csText) + '</b></span>' +
      '<span class="uh"><span>KA</span><b>' + esc(kaText) + '</b></span>' +
      '<svg class="chev" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">' +
      '<path d="m5 3 4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>' +
      '</span></button>' +
      '<div class="unit-detail expand" id="' + detailId + '" aria-hidden="true" inert>' +
      '<div class="expand-inner"><div class="unit-detail-inner" data-rendered="false"></div></div>' +
      '</div>' +
      '</div>'
    );
  }

  function topicGroupHtml(category, topics) {
    if (!topics.length) return '';
    const color = category === 'cs' ? 'var(--cs)' : category === 'ka' ? 'var(--ka)' : 'var(--non)';
    const label = category === 'cs' ? t('dTopicsCs') : category === 'ka' ? t('dTopicsKa') : t('dTopicsNon');
    const items = topics.map((topic) => {
      let html = '<li data-num="' + esc(topic.num) + '">' + esc(topic.text);
      if (topic.children && topic.children.length) {
        html += topic.children.map((child) => '<span class="sub">' + esc(child.text) + '</span>').join('');
      }
      return html + '</li>';
    }).join('');
    return (
      '<div class="topic-group">' +
      '<h4><i style="background:' + color + '"></i>' + esc(label) + ' · ' + fmt(topics.length) + '</h4>' +
      '<ol>' + items + '</ol>' +
      '</div>'
    );
  }

  function unitDetailHtml(unit, area) {
    const groups = [
      ['cs', unit.topics.filter((topic) => topic.cat === 'cs')],
      ['ka', unit.topics.filter((topic) => topic.cat === 'ka')],
      ['non', unit.topics.filter((topic) => topic.cat !== 'cs' && topic.cat !== 'ka')]
    ];
    return groups.filter((entry) => entry[1].length)
      .map((entry) => topicGroupHtml(entry[0], entry[1]))
      .join('') +
      '<p class="outcome-count">' + esc(t('dOutcomeCount', { n: fmt(unit.counts.outcomes) })) + '</p>';
  }

  function openUnitRow(row, options) {
    options = options || {};
    const inner = row.querySelector('.unit-detail-inner');
    const panel = row.querySelector('.unit-detail');
    const button = row.querySelector('.unit-btn');
    if (!inner || !panel || !button) return;
    if (inner.dataset.rendered !== 'true') {
      const area = AREAS.find((entry) => entry.id === row.dataset.area);
      const unit = area && area.units.find((entry) => entry.id === row.dataset.unit);
      if (area && unit) {
        inner.innerHTML = unitDetailHtml(unit, area);
        inner.dataset.rendered = 'true';
      }
    }
    row.classList.add('is-open');
    clearTimeout(panel._collapseTimer);
    panel._collapseTimer = null;
    panel.classList.remove('is-collapsing');
    panel.classList.add('is-open');
    panel.removeAttribute('inert');
    panel.setAttribute('aria-hidden', 'false');
    button.setAttribute('aria-expanded', 'true');
    if (!options.silent) {
      const scroller = options.context === 'drawer' ? $('#drawerBody') : window;
      const offset = options.context === 'drawer' ? drawerTopOffset() : topbarOffset();
      revealExpanded(button, panel, scroller, offset);
    }
  }

  function closeUnitRow(row) {
    const panel = row.querySelector('.unit-detail');
    const button = row.querySelector('.unit-btn');
    if (!panel || !button) return;
    cancelReveal(panel);
    row.classList.remove('is-open');
    panel.classList.remove('is-open');
    panel.classList.add('is-collapsing');
    clearTimeout(panel._collapseTimer);
    panel._collapseTimer = setTimeout(() => {
      panel.classList.remove('is-collapsing');
      panel._collapseTimer = null;
    }, motionReduced() ? 0 : 280);
    panel.setAttribute('inert', '');
    panel.setAttribute('aria-hidden', 'true');
    button.setAttribute('aria-expanded', 'false');
  }

  function toggleUnitRow(row, scope, options) {
    options = options || {};
    if (row.classList.contains('is-open')) {
      closeUnitRow(row);
      state.openUnit = null;
      return;
    }
    const current = scope.querySelector('.unit-row.is-open');
    if (current && current !== row) closeUnitRow(current);
    openUnitRow(row, options);
    state.openUnit = row.dataset.unit;
  }

  /* ---------------------------------------------------------------- drawer */

  const drawer = $('#drawer');
  const drawerBody = $('#drawerBody');
  const drawerScrim = $('#drawerScrim');

  function setTopbarHidden(hidden) {
    if (topbarHidden === hidden) return;
    topbarHidden = hidden;
    const topbar = $('#topbar');
    if (!topbar) return;
    topbar.classList.toggle('is-hidden', hidden);
    topbar.toggleAttribute('inert', hidden);
  }

  function topbarOffset() {
    const topbar = $('#topbar');
    return (topbar ? topbar.getBoundingClientRect().height : 0) + 18;
  }

  function drawerTopOffset() {
    // The drawer header sits outside the scrolling body, so only a small
    // breathing room is needed inside the body's own viewport.
    return 16;
  }

  function drawerBodyHtml(area) {
    const courses = area.typicalCourses || [];
    const summary = state.lang === 'en' ? area.summaryEn : area.summaryZh;
    const note = state.lang === 'en' ? area.hours.noteEn : area.hours.noteZh;

    return (
      '<p class="d-summary">' + esc(summary) + '</p>' +
      '<dl class="d-kpis">' +
      '<div><dt>' + esc(t('dKpiCs')) + '</dt><dd>' + fmt(area.hours.cs) + '</dd></div>' +
      '<div><dt>' + esc(t('dKpiKa')) + '</dt><dd>' + fmt(area.hours.ka) + '</dd></div>' +
      '<div><dt>' + esc(t('dKpiTotal')) + '</dt><dd>' + fmt(area.hours.total) + '</dd></div>' +
      '<div><dt>' + esc(t('dKpiUnits')) + '</dt><dd>' + fmt(area.counts.units) + '</dd></div>' +
      '<div><dt>' + esc(t('dKpiTopics')) + '</dt><dd>' + fmt(area.counts.topics) + '</dd></div>' +
      '<div><dt>' + esc(t('dKpiOutcomes')) + '</dt><dd>' + fmt(area.counts.outcomes) + '</dd></div>' +
      '</dl>' +
      (note
        ? '<div class="d-note"><b>' + esc(t('dSharedNote')) + '</b> · ' + esc(note) + '</div>'
        : '') +
      '<section class="d-section" data-section="units">' +
      '<div class="d-section-head"><h3>' + esc(t('dUnits')) + '</h3><span>' + fmt(area.units.length) + '</span></div>' +
      '<p class="d-topics-hint">' + esc(t('dUnitsHint')) + '</p>' +
      area.units.map((unit) => unitRowHtml(unit, area, 'drawer')).join('') +
      '</section>' +
      '<section class="d-section" data-section="courses">' +
      '<div class="d-section-head"><h3>' + esc(t('dCourses')) + '</h3><span>' + fmt(courses.length) + '</span></div>' +
      '<p class="d-topics-hint">' + esc(t('dCoursesHint')) + '</p>' +
      (courses.length
        ? '<div class="course-grid">' + courses.map(courseCardHtml).join('') + '</div>'
        : '<p class="empty-note">' + esc(t('dNoCourses')) + '</p>') +
      '</section>' +
      '<p class="d-links"><a href="https://doi.org/10.1145/3664191" target="_blank" rel="noopener noreferrer">DOI</a>' +
      '<a href="' + PDF_HREF + '" target="_blank" rel="noopener noreferrer">' + esc(t('openPdf')) + '</a></p>'
    );
  }

  function openDrawer(id, options) {
    options = options || {};
    const area = AREAS.find((entry) => entry.id === id);
    if (!area) return;

    setTopbarHidden(false);
    topbarDownTravel = 0;
    const wasHidden = drawer.hidden;
    if (wasHidden) lastFocus = document.activeElement;
    const scrollTop = options.keepScroll ? drawerBody.scrollTop : 0;

    state.openArea = id;
    if (!options.preserveUnit) state.openUnit = null;

    drawer.style.setProperty('--c', areaColor(area));
    $('#drawerAbbr').textContent = area.abbr;
    $('#drawerAbbr').style.setProperty('--c', areaColor(area));
    $('#drawerTitle').textContent = areaName(area);
    $('#drawerSub').textContent =
      areaAlt(area) + ' · ' + groupName(groupOf(area.group)) + ' · ' + t('page', { n: area.page });

    clearRevealTimers(drawerBody);
    drawerBody.innerHTML = drawerBodyHtml(area);

    drawer.hidden = false;
    drawerScrim.hidden = false;
    document.body.classList.add('is-locked');
    if (!drawer.classList.contains('is-open')) {
      requestAnimationFrame(() => {
        drawer.classList.add('is-open');
        drawerScrim.classList.add('is-open');
      });
    }

    drawerBody.scrollTop = scrollTop;
    if (state.openUnit) {
      const row = drawerBody.querySelector('.unit-row[data-unit="' + cssEscape(state.openUnit) + '"]');
      if (row) openUnitRow(row, { silent: true, context: 'drawer' });
    }

    if (wasHidden) {
      try { drawer.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
    }

    try { history.replaceState(null, '', '#ka=' + encodeURIComponent(id)); } catch (e) { /* ignore */ }
    syncOpenMarks();
  }

  function closeDrawer() {
    if (drawer.hidden) return;
    clearRevealTimers(drawerBody);
    drawer.classList.remove('is-open');
    drawerScrim.classList.remove('is-open');
    state.openArea = null;
    state.openUnit = null;
    document.body.classList.remove('is-locked');
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* ignore */ }
    syncOpenMarks();
    setTimeout(() => {
      if (state.openArea) return;
      drawer.hidden = true;
      drawerScrim.hidden = true;
      drawerBody.innerHTML = '';
      const focusTarget = lastFocus;
      lastFocus = null;
      if (focusTarget && focusTarget.isConnected) {
        try { focusTarget.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
      }
    }, motionReduced() ? 0 : 250);
  }

  function syncOpenMarks() {
    $$('.bar-row').forEach((row) => row.classList.toggle('is-open', row.dataset.area === state.openArea));
    $$('.topic-row').forEach((row) => row.classList.toggle('is-open', row.dataset.area === state.openArea));
    $$('#areaTableBody tr[data-area]').forEach((row) => row.classList.toggle('is-open', row.dataset.area === state.openArea));
  }

  /* ---------------------------------------------------------------- search */

  function buildIndex() {
    const items = [];
    AREAS.forEach((area) => {
      items.push({
        kind: 'area',
        id: area.id,
        abbr: area.abbr,
        titleZh: area.nameZh,
        titleEn: area.nameEn,
        area: area
      });
      area.units.forEach((unit) => {
        items.push({
          kind: 'unit',
          id: unit.id,
          abbr: unit.code,
          titleZh: unit.nameZh,
          titleEn: unit.nameEn,
          area: area,
          unit: unit
        });
      });
      (area.typicalCourses || []).forEach((course, index) => {
        items.push({
          kind: 'course',
          id: area.id + '-course-' + index,
          abbr: area.abbr,
          titleZh: course.titleZh,
          titleEn: course.titleEn,
          area: area,
          course: course
        });
      });
    });
    return items;
  }

  const SEARCH_INDEX = buildIndex();
  const searchInput = $('#search');
  const searchResults = $('#searchResults');

  function searchableText(item) {
    const courseText = item.course
      ? [item.course.focusZh, item.course.focusEn, item.course.titleZh, item.course.titleEn].join(' ')
      : '';
    return [
      item.abbr,
      item.titleZh,
      item.titleEn,
      item.area.abbr,
      item.area.nameZh,
      item.area.nameEn,
      courseText
    ].join(' ').toLowerCase();
  }

  function runSearch(query) {
    const needle = query.trim().toLowerCase();
    if (!needle) return [];
    const scored = [];
    SEARCH_INDEX.forEach((item) => {
      const haystack = searchableText(item);
      if (haystack.indexOf(needle) === -1) return;
      let score = 0;
      const abbr = item.abbr.toLowerCase();
      if (abbr === needle) score += 110;
      else if (abbr.indexOf(needle) === 0) score += 64;
      else if (abbr.indexOf(needle) !== -1) score += 42;
      if ((item.titleZh || '').toLowerCase().indexOf(needle) === 0) score += 52;
      else if ((item.titleZh || '').toLowerCase().indexOf(needle) !== -1) score += 26;
      if ((item.titleEn || '').toLowerCase().indexOf(needle) === 0) score += 46;
      else if ((item.titleEn || '').toLowerCase().indexOf(needle) !== -1) score += 22;
      if (item.kind === 'area') score += 16;
      if (item.kind === 'course') score += 8;
      scored.push({ item: item, score: score });
    });
    return scored
      .sort((a, b) => b.score - a.score || a.item.id.localeCompare(b.item.id))
      .slice(0, 12)
      .map((entry) => entry.item);
  }

  function renderSearch(query) {
    const results = runSearch(query);
    if (!query.trim()) {
      searchResults.hidden = true;
      searchInput.setAttribute('aria-expanded', 'false');
      return;
    }
    if (!results.length) {
      searchResults.innerHTML = '<p class="sr-empty">' + esc(t('srNoResult')) + '</p>';
    } else {
      searchResults.innerHTML = results.map((result) => {
        const title = state.lang === 'en' ? result.titleEn : result.titleZh;
        const kind = result.kind === 'area' ? t('srArea') : result.kind === 'unit' ? t('srUnit') : t('srCourse');
        return (
          '<button type="button" class="sr-item" data-area="' + esc(result.area.id) + '"' +
          (result.kind === 'unit' ? ' data-unit="' + esc(result.id) + '"' : '') +
          (result.kind === 'course' ? ' data-course="1"' : '') + '>' +
          '<span class="sr-abbr">' + esc(result.abbr) + '</span>' +
          '<span class="sr-body"><span class="sr-title">' + esc(title) + '</span>' +
          '<span class="sr-meta">' + esc(result.area.abbr + ' · ' + areaName(result.area)) + '</span></span>' +
          '<span class="sr-kind">' + esc(kind) + '</span>' +
          '</button>'
        );
      }).join('') +
      '<p class="sr-hint">' + esc(t('searchHint')) + '</p>';
    }
    searchResults.hidden = false;
    searchInput.setAttribute('aria-expanded', 'true');
  }

  function closeSearch() {
    searchResults.hidden = true;
    searchInput.setAttribute('aria-expanded', 'false');
  }

  function activateSearchItem(item) {
    if (!item) return;
    const areaId = item.dataset.area;
    const unitId = item.dataset.unit;
    const isCourse = item.dataset.course === '1';
    openDrawer(areaId);
    if (unitId) {
      const row = drawerBody.querySelector('.unit-row[data-unit="' + cssEscape(unitId) + '"]');
      if (row) {
        const button = row.querySelector('.unit-btn');
        if (button) button.click();
      }
    } else if (isCourse) {
      setTimeout(() => {
        const section = drawerBody.querySelector('[data-section="courses"]');
        if (section) {
          const bodyTop = drawerBody.getBoundingClientRect().top;
          const offset = section.getBoundingClientRect().top - bodyTop + drawerBody.scrollTop - 10;
          drawerBody.scrollTo({
            top: Math.max(0, offset),
            behavior: motionReduced() ? 'auto' : 'smooth'
          });
        }
      }, 100);
    }
    searchInput.value = '';
    closeSearch();
    hideTip();
  }

  /* ------------------------------------------------------------- filters */

  function renderFilters() {
    const host = $('#groupChips');
    const allCount = AREAS.length;
    host.innerHTML =
      '<button type="button" class="chip" data-group="all" style="--c:var(--text)">' +
      esc(t('allGroups')) + '<span class="chip-count">' + allCount + '</span></button>' +
      GROUPS.map((group) => {
        const count = AREAS.filter((area) => area.group === group.id).length;
        return (
          '<button type="button" class="chip" data-group="' + group.id + '" style="--c:' + group.color + '">' +
          '<span class="chip-dot"></span>' + esc(groupName(group)) +
          '<span class="chip-count">' + count + '</span></button>'
        );
      }).join('');

    updateFilterChipStates();
  }

  function updateFilterChipStates() {
    const allActive = state.groups.size === GROUPS.length;
    const allChip = $('#groupChips .chip[data-group="all"]');
    if (allChip) allChip.setAttribute('aria-pressed', allActive ? 'true' : 'false');
    GROUPS.forEach((group) => {
      const chip = $('#groupChips .chip[data-group="' + cssEscape(group.id) + '"]');
      if (chip) chip.setAttribute('aria-pressed', state.groups.has(group.id) ? 'true' : 'false');
    });
    updateFilterNote();
  }

  function updateFilterNote() {
    const note = $('#filterNote');
    if (!isFiltered()) {
      note.textContent = '';
      return;
    }
    const list = filteredAreas();
    const sum = totalsOf(list);
    note.textContent = fmt(list.length) + ' ' + t('unitArea') + ' · ' + fmt(sum.units) + ' ' + t('unitUnit');
  }

  /* ------------------------------------------------------- static text etc. */

  function applyStaticText() {
    document.documentElement.lang = state.lang === 'en' ? 'en' : 'zh-CN';
    document.title = t('appTitle') + ' · Computer Science Curricula 2023';
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', t('metaDescription'));

    $$('[data-i18n]').forEach((element) => {
      const key = element.dataset.i18n;
      const value = t(key);
      if (value != null) element.textContent = value;
    });
    $$('[data-i18n-placeholder]').forEach((element) => {
      element.placeholder = t(element.dataset.i18nPlaceholder);
    });
    $$('[data-i18n-aria]').forEach((element) => {
      element.setAttribute('aria-label', t(element.dataset.i18nAria));
    });

    const langSwitch = $('#langSwitch');
    langSwitch.dataset.lang = state.lang;
    $$('button', langSwitch).forEach((button) => {
      const on = button.dataset.lang === state.lang;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    updateThemeToggleLabel();
    positionThumb(langSwitch);
    positionThumb($('#metricSwitch'));
  }

  function positionThumb(host) {
    if (!host) return;
    const thumb = host.querySelector('.lang-thumb, .seg-thumb');
    const active = host.querySelector('button[aria-selected="true"], button.is-active');
    if (!thumb || !active) return;
    const hostRect = host.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();
    if (!activeRect.width) return;
    const padding = parseFloat(getComputedStyle(host).paddingLeft) || 0;
    thumb.style.width = activeRect.width + 'px';
    thumb.style.transform = 'translateX(' + (activeRect.left - hostRect.left - padding) + 'px)';
  }

  function updateThemeToggleLabel() {
    const button = $('#themeToggle');
    if (!button) return;
    const dark = document.documentElement.dataset.theme === 'dark';
    const label = t(dark ? 'themeToLight' : 'themeToDark');
    button.setAttribute('aria-label', label);
    button.setAttribute('title', label);
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    writeStore('cs2023dash:theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#08090c' : '#f2f3f6');
    updateThemeToggleLabel();
  }

  function toggleTheme(event) {
    if (themeBusy) return;
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    if (motionReduced() || typeof document.startViewTransition !== 'function') {
      applyTheme(next);
      return;
    }

    const button = $('#themeToggle');
    const box = button ? button.getBoundingClientRect() : null;
    const x = event && event.clientX ? event.clientX : (box ? box.left + box.width / 2 : window.innerWidth - 40);
    const y = event && event.clientY ? event.clientY : (box ? box.top + box.height / 2 : 40);
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    ) + 2;
    const root = document.documentElement;

    themeBusy = true;
    root.style.setProperty('--theme-x', x + 'px');
    root.style.setProperty('--theme-y', y + 'px');
    root.style.setProperty('--theme-r', radius + 'px');

    let cleaned = false;
    let fallback = 0;
    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      clearTimeout(fallback);
      root.style.removeProperty('--theme-x');
      root.style.removeProperty('--theme-y');
      root.style.removeProperty('--theme-r');
      themeBusy = false;
    };

    try {
      const transition = document.startViewTransition(() => applyTheme(next));
      transition.finished.then(cleanup, cleanup);
      // Never leave the theme button locked if a transition is interrupted.
      fallback = setTimeout(cleanup, 520);
    } catch (error) {
      cleanup();
      applyTheme(next);
    }
  }

  /* Text-only language transition. The page, cards, charts and controls keep
     their place; the copy dips and fades, is replaced, then settles back in. */
  const LANG_FADE_SELECTOR = [
    '.brand-text > *',
    '.filter-label',
    '.snapshot > span[data-i18n]',
    '.filter-note',
    '.page-head .eyebrow',
    '.page-head h1',
    '.page-head .page-sub',
    '.kpi-label > span',
    '.kpi-value',
    '.kpi-sub',
    '.card-head h2',
    '.card-sub',
    '.card-foot',
    '.block-head > span',
    '.block-head-note',
    '.share-legend .sl-name',
    '.share-legend .sl-pct',
    '.g-name > span',
    '.g-val',
    '.g-legend li',
    '.mini-legend li > span:last-child',
    '.bar-label .bl-abbr',
    '.bar-label .bl-name',
    '.bar-value',
    '.bars-axis .axis-track span',
    '.rose-center b',
    '.rose-center span',
    '.scatter-wrap .s-tick',
    '.scatter-wrap .s-label',
    '.topic-row .tr-abbr',
    '.topic-row .tr-name',
    '.topic-total',
    '.table-count',
    'tbody .area-names b',
    'tbody .area-names small',
    '.unit-name b',
    '.unit-meta',
    '.unit-hours .uh span',
    '.unit-hours .uh b',
    '.unit-detail-inner .topic-group h4',
    '.unit-detail-inner .topic-group li',
    '.outcome-count',
    '.course-card h4',
    '.course-card p',
    '.d-summary',
    '.d-kpis dt',
    '.d-kpis dd',
    '.d-section-head h3',
    '.d-section-head span',
    '.d-topics-hint',
    '.d-links',
    '#drawerTitle',
    '#drawerSub',
    '.page-foot p',
    '.page-foot-meta a',
    '.empty',
    '.empty-note'
  ].join(',');

  function visibleLanguageText() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    return $$(LANG_FADE_SELECTOR).filter((element) => {
      const box = element.getBoundingClientRect();
      return box.width > 0 && box.height > 0 &&
        box.bottom > 0 && box.top < height &&
        box.right > 0 && box.left < width;
    });
  }

  function markLanguageText() {
    const targets = visibleLanguageText();
    targets.forEach((element) => element.classList.add('lang-fade'));
    return targets;
  }

  function fadeLanguageOut(targets) {
    if (!targets.length) return Promise.resolve();
    const root = document.documentElement;
    root.classList.add('is-lang-leaving');
    // Commit the hidden state now, so the fade begins on the next frame. The
    // swap can start before the full 150ms has elapsed; by then the copy is
    // already nearly transparent, and rendering under it avoids a blank gap.
    void targets[0].offsetWidth;
    return new Promise((resolve) => setTimeout(resolve, 110));
  }

  function setLanguage(next) {
    state.lang = next;
    writeStore('cs2023dash:lang', state.lang);
    closeSearch();
    applyStaticText();
    renderFilters();
    renderAll({ animate: false });
    if (state.openArea) {
      openDrawer(state.openArea, { preserveUnit: true, keepScroll: true });
    }
    requestAnimationFrame(() => {
      positionThumb($('#langSwitch'));
      positionThumb($('#metricSwitch'));
    });
  }

  async function switchLanguage(next) {
    if (next === state.lang || langBusy) return;
    if (motionReduced()) {
      setLanguage(next);
      return;
    }

    langBusy = true;
    // The selected language and its thumb respond immediately; only the copy
    // waits for the short downward fade.
    const langSwitch = $('#langSwitch');
    if (langSwitch) {
      $$('button', langSwitch).forEach((button) => {
        const on = button.dataset.lang === next;
        button.classList.toggle('is-active', on);
        button.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      positionThumb(langSwitch);
    }

    const root = document.documentElement;
    const leaving = markLanguageText();
    await fadeLanguageOut(leaving);
    setLanguage(next);
    markLanguageText();
    requestAnimationFrame(() => requestAnimationFrame(() => {
      root.classList.remove('is-lang-leaving');
      setTimeout(() => { langBusy = false; }, 220);
    }));
  }

  function renderAll(options) {
    options = options || {};
    renderKpis(options);
    renderBars(options);
    renderShare(options);
    renderTopicRows(options);
    renderScatter();
    renderTable(options);
    syncOpenMarks();
  }

  /* --------------------------------------------------------------- events */

  function bindEvents() {
    $('#themeToggle').addEventListener('click', toggleTheme);

    const topbar = $('#topbar');
    if (topbar) {
      topbar.addEventListener('focusin', () => {
        topbarDownTravel = 0;
        setTopbarHidden(false);
      });
    }

    $('#langSwitch').addEventListener('click', (event) => {
      const button = event.target.closest('button[data-lang]');
      if (!button) return;
      switchLanguage(button.dataset.lang);
    });

    $('#metricSwitch').addEventListener('click', (event) => {
      const button = event.target.closest('button[data-metric]');
      if (!button || button.dataset.metric === state.metric) return;
      state.metric = button.dataset.metric;
      $$('#metricSwitch button').forEach((entry) => {
        const on = entry.dataset.metric === state.metric;
        entry.classList.toggle('is-active', on);
        entry.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      positionThumb($('#metricSwitch'));
      renderBars({ animate: true });
    });

    $('#resetFilters').addEventListener('click', () => {
      state.groups = new Set(GROUPS.map((group) => group.id));
      state.metric = 'total';
      $$('#metricSwitch button').forEach((button) => {
        const on = button.dataset.metric === 'total';
        button.classList.toggle('is-active', on);
        button.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      updateFilterChipStates();
      renderAll({ animate: true });
      positionThumb($('#metricSwitch'));
    });

    $('#groupChips').addEventListener('click', (event) => {
      const chip = event.target.closest('.chip');
      if (!chip) return;
      const id = chip.dataset.group;
      if (id === 'all') {
        state.groups = new Set(GROUPS.map((group) => group.id));
      } else if (state.groups.has(id)) {
        if (state.groups.size === 1) {
          chip.classList.remove('is-denied');
          void chip.offsetWidth;
          chip.classList.add('is-denied');
          return;
        }
        state.groups.delete(id);
      } else {
        state.groups.add(id);
      }
      updateFilterChipStates();
      renderAll({ animate: true });
    });

    $('#areaTableBody').addEventListener('click', (event) => {
      const row = event.target.closest('tr[data-area]');
      if (row) openDrawer(row.dataset.area);
    });
    $('#areaTableBody').addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const row = event.target.closest('tr[data-area]');
      if (row) {
        event.preventDefault();
        openDrawer(row.dataset.area);
      }
    });

    $('#areaTable thead').addEventListener('click', (event) => {
      const button = event.target.closest('button[data-sort]');
      if (!button) return;
      const key = button.dataset.sort;
      if (state.sortKey === key) {
        state.sortDir *= -1;
      } else {
        state.sortKey = key;
        state.sortDir = key === 'name' || key === 'group' ? 1 : -1;
      }
      renderTable({ animate: true });
      syncOpenMarks();
    });

    drawerBody.addEventListener('click', (event) => {
      const unitButton = event.target.closest('.unit-btn');
      if (!unitButton) return;
      const row = unitButton.closest('.unit-row');
      if (row) toggleUnitRow(row, drawerBody, { context: 'drawer' });
    });

    $('#drawerClose').addEventListener('click', closeDrawer);
    drawerScrim.addEventListener('click', closeDrawer);

    window.addEventListener('hashchange', () => {
      const match = /(?:^|[#&])ka=([^&]+)/.exec(location.hash || '');
      if (match) {
        const id = decodeURIComponent(match[1]);
        if (AREAS.some((area) => area.id === id) && state.openArea !== id) openDrawer(id);
      } else if (!drawer.hidden) {
        closeDrawer();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        if (!searchResults.hidden) {
          closeSearch();
          searchInput.blur();
          return;
        }
        if (!drawer.hidden) closeDrawer();
      }
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      if (event.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA' && drawer.hidden) {
        event.preventDefault();
        searchInput.focus();
      }
    });

    searchInput.addEventListener('input', () => renderSearch(searchInput.value));    searchInput.addEventListener('focus', () => {
      if (searchInput.value.trim()) renderSearch(searchInput.value);
    });
    searchInput.addEventListener('keydown', (event) => {
      const items = $$('.sr-item', searchResults);
      if (event.key === 'Enter' && items.length) {
        event.preventDefault();
        items[0].click();
      }
      if (event.key === 'ArrowDown' && items.length) {
        event.preventDefault();
        items[0].focus();
      }
    });
    searchResults.addEventListener('click', (event) => {
      const item = event.target.closest('.sr-item');
      if (item) activateSearchItem(item);
    });
    searchResults.addEventListener('keydown', (event) => {
      const items = $$('.sr-item', searchResults);
      const index = items.indexOf(document.activeElement);
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        (items[index + 1] || items[0]).focus();
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        if (index <= 0) searchInput.focus();
        else items[index - 1].focus();
      } else if (event.key === 'Enter' && index >= 0) {
        event.preventDefault();
        items[index].click();
      }
    });

    document.addEventListener('click', (event) => {
      if (!searchResults.hidden && !event.target.closest('.search')) closeSearch();
    });

    let scrollTicking = false;
    lastScrollY = window.scrollY;
    window.addEventListener('scroll', () => {
      hideTip();
      if (scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(() => {
        scrollTicking = false;
        const topbar = $('#topbar');
        if (!topbar) return;
        const y = Math.max(0, window.scrollY);
        const delta = y - lastScrollY;
        lastScrollY = y;
        topbar.classList.toggle('is-scrolled', y > 6);

        const holdOpen = document.body.classList.contains('is-locked') ||
          document.activeElement === searchInput ||
          !searchResults.hidden;
        if (holdOpen || y <= 8) {
          topbarDownTravel = 0;
          setTopbarHidden(false);
          return;
        }
        if (delta < 0) {
          topbarDownTravel = 0;
          setTopbarHidden(false);
        } else if (delta > 0) {
          topbarDownTravel += delta;
          if (topbarDownTravel > 18 && y > 64) setTopbarHidden(true);
        }
      });
    }, { passive: true });

    const cancelAutoScroll = () => {
      window._scrollToken = (window._scrollToken || 0) + 1;
      drawerBody._scrollToken = (drawerBody._scrollToken || 0) + 1;
    };
    window.addEventListener('wheel', cancelAutoScroll, { passive: true });
    window.addEventListener('touchstart', cancelAutoScroll, { passive: true });

    let resizeTicking = false;
    window.addEventListener('resize', () => {
      if (resizeTicking) return;
      resizeTicking = true;
      requestAnimationFrame(() => {
        resizeTicking = false;
        topbarDownTravel = 0;
        setTopbarHidden(false);
        positionThumb($('#langSwitch'));
        positionThumb($('#metricSwitch'));
        maybeResizeScatter();
      });
    }, { passive: true });

    document.addEventListener('pointerdown', (event) => {
      if (event.button !== 0 || motionReduced()) return;
      const target = event.target.closest(
        '.bar-row, .topic-row, .unit-btn, .chip, ' +
        '.segmented button, .icon-btn, .link-btn, .sr-item'
      );
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const old = target.querySelector('.tap');
      if (old) old.remove();
      const tap = document.createElement('span');
      tap.className = 'tap';
      tap.style.left = (event.clientX - rect.left) + 'px';
      tap.style.top = (event.clientY - rect.top) + 'px';
      target.appendChild(tap);
      setTimeout(() => tap.remove(), 520);
    }, { passive: true });

    if (window.ResizeObserver) {
      const observer = new ResizeObserver(() => {
        positionThumb($('#langSwitch'));
        positionThumb($('#metricSwitch'));
        maybeResizeScatter();
      });
      [$('#langSwitch'), $('#metricSwitch'), $('#scatter')].forEach((element) => {
        if (element) observer.observe(element);
      });
    }
  }

  /* ----------------------------------------------------------------- init */

  function init() {
    applyStaticText();
    bindEvents();
    renderFilters();
    renderAll({ animate: false });
    maybeResizeScatter();

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', document.documentElement.dataset.theme === 'dark' ? '#08090c' : '#f2f3f6');
    }
    updateThemeToggleLabel();

    const hashMatch = /(?:^|[#&])ka=([^&]+)/.exec(location.hash || '');
    if (hashMatch) {
      const id = decodeURIComponent(hashMatch[1]);
      if (AREAS.some((area) => area.id === id)) {
        setTimeout(() => openDrawer(id), 80);
      }
    }

    requestAnimationFrame(() => {
      positionThumb($('#langSwitch'));
      positionThumb($('#metricSwitch'));
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        positionThumb($('#langSwitch'));
        positionThumb($('#metricSwitch'));
      }).catch(() => {});
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
