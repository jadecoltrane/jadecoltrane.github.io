(() => {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  /* ---------- 1. Clean Reading Real Screenshot Slider ---------- */
  const crSlider = document.getElementById("crSlider");
  const crCompare = document.getElementById("crCompare");
  const crPercent = document.getElementById("crPercent");
  if (crSlider && crCompare && crPercent) {
    crSlider.addEventListener("input", () => {
      const val = Number(crSlider.value);
      crCompare.style.setProperty("--split", val + "%");
      crPercent.textContent = `Clean Reading 视野 ${100 - val}%`;
    });
  }

  /* ---------- 2. Daily English Live Voice State Machine ---------- */
  const voiceOrder = ["idle", "listening", "speaking", "interrupted"];
  let voiceIdx = 0;

  function setVoiceState(key) {
    const s = DATA.voiceStates[key];
    if (!s) return;
    voiceIdx = voiceOrder.indexOf(key);
    document.getElementById("voiceBadge").textContent = s.badge;
    document.getElementById("voiceTimer").textContent = s.timer;
    document.getElementById("voiceCaption").textContent = s.caption;
    document.getElementById("voiceOrb").className = "orb-btn " + s.cls;
    [1, 2, 3].forEach((n, i) => {
      document.getElementById("chip" + n).classList.toggle("hit", Boolean(s.chips[i]));
    });
    document.querySelectorAll("[data-vstate]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.vstate === key);
    });
  }

  const voiceOrb = document.getElementById("voiceOrb");
  if (voiceOrb) {
    voiceOrb.addEventListener("click", () => {
      setVoiceState(voiceOrder[(voiceIdx + 1) % voiceOrder.length]);
    });
  }
  document.querySelectorAll("[data-vstate]").forEach((btn) => {
    btn.addEventListener("click", () => setVoiceState(btn.dataset.vstate));
  });

  /* ---------- 3. 一页日常 AI Synthesis Process (Streaming) ---------- */
  const synthNoteA = document.getElementById("synthNoteA");
  const synthNoteB = document.getElementById("synthNoteB");
  const synthDot = document.getElementById("synthDot");
  const synthStatusText = document.getElementById("synthStatusText");
  const synthTitle = document.getElementById("synthTitle");
  const synthText = document.getElementById("synthText");
  const synthAction = document.getElementById("synthAction");
  const synthActionText = document.getElementById("synthActionText");
  const aiGenBadge = document.getElementById("aiGenBadge");
  const btnRunSynth = document.getElementById("btnRunSynth");
  const btnSwitchSynth = document.getElementById("btnSwitchSynth");

  let synthIdx = 0;
  let synthTimers = [];
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function clearSynthTimers() {
    synthTimers.forEach((id) => { clearTimeout(id); clearInterval(id); });
    synthTimers = [];
  }

  function renderSynthInstant(idx) {
    clearSynthTimers();
    const item = DATA.homeSyntheses[idx];
    if (!item) return;
    synthNoteA.textContent = item.notes[0];
    synthNoteB.textContent = item.notes[1];
    synthNoteA.classList.remove("scanning");
    synthNoteB.classList.remove("scanning");
    synthDot.className = "synth-dot done";
    synthStatusText.textContent = `${item.linkHint} · 已生成`;
    aiGenBadge.textContent = "已生成";
    synthTitle.style.opacity = "1";
    synthTitle.textContent = item.title;
    synthText.textContent = item.text;
    synthActionText.textContent = item.action;
    synthAction.classList.remove("hidden-step");
    btnRunSynth.textContent = "▶ 演示 AI 生成过程";
    btnSwitchSynth.textContent = `换一组旧笔记 (${idx + 1}/${DATA.homeSyntheses.length})`;
  }

  function runSynthAnimation(idx) {
    clearSynthTimers();
    const item = DATA.homeSyntheses[idx];
    if (!item) return;
    if (reducedMotion) {
      renderSynthInstant(idx);
      return;
    }

    synthNoteA.textContent = item.notes[0];
    synthNoteB.textContent = item.notes[1];
    synthNoteA.classList.add("scanning");
    synthNoteB.classList.remove("scanning");
    synthDot.className = "synth-dot busy";
    aiGenBadge.textContent = "检索中…";
    synthStatusText.textContent = "Step 1/3 · 正在检索库内散落旧笔记…";
    synthTitle.style.opacity = "0.35";
    synthTitle.textContent = "正在提炼标题…";
    synthText.innerHTML = '<span class="synth-caret" aria-hidden="true"></span>';
    synthAction.classList.add("hidden-step");
    synthActionText.textContent = item.action;
    btnRunSynth.textContent = "↻ 重新演示";
    btnSwitchSynth.textContent = `换一组旧笔记 (${idx + 1}/${DATA.homeSyntheses.length})`;

    synthTimers.push(setTimeout(() => {
      synthNoteB.classList.add("scanning");
      aiGenBadge.textContent = "关联交集…";
      synthStatusText.textContent = `Step 2/3 · ${item.linkHint}`;
    }, 380));

    synthTimers.push(setTimeout(() => {
      aiGenBadge.textContent = "流式生成中";
      synthStatusText.textContent = "Step 3/3 · 正在编排「今日一读」短文…";
      synthTitle.style.opacity = "1";
      synthTitle.textContent = item.title;

      let pos = 0;
      const full = item.text;
      const iv = setInterval(() => {
        pos += 2;
        if (pos >= full.length) {
          clearInterval(iv);
          synthText.textContent = full;
          synthNoteA.classList.remove("scanning");
          synthNoteB.classList.remove("scanning");
          synthDot.className = "synth-dot done";
          aiGenBadge.textContent = "已生成";
          synthStatusText.textContent = `${item.linkHint} · 生成完成`;
          synthAction.classList.remove("hidden-step");
          btnRunSynth.textContent = "▶ 再次演示生成";
        } else {
          synthText.innerHTML = `${full.slice(0, pos)}<span class="synth-caret" aria-hidden="true"></span>`;
        }
      }, 26);
      synthTimers.push(iv);
    }, 860));
  }

  if (synthNoteA && DATA.homeSyntheses) {
    renderSynthInstant(0);
    btnRunSynth.addEventListener("click", () => runSynthAnimation(synthIdx));
    btnSwitchSynth.addEventListener("click", () => {
      synthIdx = (synthIdx + 1) % DATA.homeSyntheses.length;
      runSynthAnimation(synthIdx);
    });
  }

  /* ---------- 4. 车机节日彩蛋 HMI Event Arbiter ---------- */
  document.querySelectorAll("[data-hmi]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const s = DATA.hmiStates[btn.dataset.hmi];
      if (!s) return;
      document.getElementById("hmiBadge").textContent = s.badge;
      document.getElementById("hmiRuleTag").textContent = s.rule;
      document.getElementById("easterEgg").className = "easter-egg " + s.eggCls;
      document.getElementById("eggSub").textContent = s.eggSub;
      const banner = document.getElementById("sysBanner");
      banner.textContent = s.banner;
      banner.classList.toggle("danger", Boolean(s.danger));
      document.querySelectorAll("[data-hmi]").forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  /* ---------- 5. AI Coach 3-Layer Explorer ---------- */
  const coachTabsEl = document.getElementById("coachTabs");
  const coachDetailEl = document.getElementById("coachDetail");

  function renderCoachLayer(idx) {
    const layer = DATA.coachLayers[idx];
    if (!layer || !coachDetailEl) return;
    coachDetailEl.innerHTML = `
      <span class="coach-detail-path">${layer.path}</span>
      <h4 class="coach-detail-title">${layer.title}</h4>
      <p class="coach-detail-desc">${layer.desc}</p>
      <div class="coach-detail-points">
        ${layer.points.map((p) => `<span class="coach-pill">${p}</span>`).join("")}
      </div>
    `;
    document.querySelectorAll(".coach-tab").forEach((t, i) => {
      const active = i === idx;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });
  }

  if (coachTabsEl && DATA.coachLayers) {
    coachTabsEl.innerHTML = DATA.coachLayers.map((l, i) => `
      <button class="coach-tab ${i === 0 ? "active" : ""}" role="tab" aria-selected="${i === 0}" data-clayer="${i}">
        <span>
          <span class="coach-tab-num">${l.num}</span>
          <span class="coach-tab-name" style="margin-left:8px">${l.name}</span>
        </span>
        <span class="coach-tab-role">${l.role}</span>
      </button>
    `).join("");

    coachTabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-clayer]");
      if (btn) renderCoachLayer(Number(btn.dataset.clayer));
    });
    renderCoachLayer(0);
  }

  /* ---------- 6. Case Study Drawer & High-Res Lightbox ---------- */
  const drawer = document.getElementById("drawer");
  const backdrop = document.getElementById("backdrop");
  const drawerCode = document.getElementById("drawerCode");
  const drawerBody = document.getElementById("drawerBody");
  const drawerClose = document.getElementById("drawerClose");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCap = document.getElementById("lightboxCap");
  const lightboxClose = document.getElementById("lightboxClose");

  let lastTrigger = null;

  function openDrawer(html, code, trigger) {
    lastTrigger = trigger || lastTrigger;
    drawerCode.textContent = code;
    drawerBody.innerHTML = html;
    drawerBody.scrollTop = 0;
    drawer.hidden = false;
    requestAnimationFrame(() => {
      drawer.classList.add("open");
      backdrop.classList.add("open");
      drawerClose.focus();
    });
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    drawer.classList.remove("open");
    backdrop.classList.remove("open");
    document.body.style.overflow = "";
    setTimeout(() => { drawer.hidden = true; }, 260);
    if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
  }

  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxImg.alt = caption;
    lightboxCap.textContent = caption;
    lightbox.hidden = false;
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
    drawerClose.focus();
  }

  function renderGallery(c) {
    if (!c.gallery || c.gallery.length === 0) return "";
    const gridCls = c.galleryLayout === "phones"
      ? "gallery-grid phones"
      : c.galleryLayout === "single"
        ? "gallery-grid single"
        : "gallery-grid";
    return `
      <div class="drawer-sec">
        <h3>视觉证据 · 点击图片可放大</h3>
        <div class="${gridCls}">
          ${c.gallery.map((g) => `
            <button class="gallery-card" data-zoom-src="${g.src}" data-zoom-cap="${g.caption}" aria-label="放大查看：${g.caption}">
              <div class="gallery-thumb">
                <img src="${g.src}" alt="${g.caption}" decoding="async" />
              </div>
              <div class="gallery-cap">
                <span>${g.caption}</span>
                <span class="zoom">↗</span>
              </div>
            </button>
          `).join("")}
        </div>
      </div>
    `;
  }

  document.addEventListener("click", (e) => {
    const zoomBtn = e.target.closest("[data-zoom-src]");
    if (zoomBtn) {
      openLightbox(zoomBtn.dataset.zoomSrc, zoomBtn.dataset.zoomCap);
      return;
    }

    const caseBtn = e.target.closest("[data-case]");
    if (!caseBtn) return;
    const c = DATA.cases[caseBtn.dataset.case];
    if (!c) return;

    openDrawer(`
      <div>
        <h2 class="drawer-title" id="drawerTitle">${c.title}</h2>
        <p class="drawer-sub">${c.sub}</p>
      </div>
      <div class="drawer-facts">
        ${c.facts.map(([k, v]) => `<div><div class="fact-k">${k}</div><div class="fact-v">${v}</div></div>`).join("")}
      </div>
      ${renderGallery(c)}
      <div class="drawer-sec">
        <h3>01 / 问题与起点</h3>
        <p>${c.problem}</p>
      </div>
      <div class="drawer-sec">
        <h3>02 / 核心设计决策</h3>
        <ul>${c.decisions.map((d) => `<li>${d}</li>`).join("")}</ul>
      </div>
      <div class="drawer-sec">
        <h3>03 / 真实边界说明</h3>
        <div class="note-box">${c.boundary}</div>
      </div>
    `, c.code, caseBtn);
  });

  document.getElementById("btnAbout").addEventListener("click", (e) => {
    openDrawer(`
      <div>
        <h2 class="drawer-title" id="drawerTitle">关于 Jade</h2>
        <p class="drawer-sub">
          都柏林大学人机交互（HCI）硕士，近 3 年车载系统与多屏体验设计经验。擅长在复杂系统规则中理出清晰秩序，也习惯用 AI 辅助把日常想法亲手做成真实可用的产品与工具。
        </p>
      </div>
      <div class="drawer-facts">
        <div><div class="fact-k">求职方向</div><div class="fact-v">通用产品 / AI 交互 / 系统 UX</div></div>
        <div><div class="fact-k">坐标与节奏</div><div class="fact-v">上海 · 关注 2027 春招机会</div></div>
        <div><div class="fact-k">工作语言</div><div class="fact-v">中文 · English (IELTS 6.5)</div></div>
      </div>
      <div class="drawer-sec">
        <h3>为什么这样组织这份作品集</h3>
        <p>
          相比把静态截图排成长图，我更希望面试官打开网站 15 秒内，既能快速扫完主力项目，又能亲手拖一下真实排版对比滑块、点一下实时语音状态机和系统事件仲裁器——直接摸到我的设计判断标准。
        </p>
      </div>
      <div class="drawer-sec">
        <h3>公开版隐私说明</h3>
        <div class="note-box">
          本公开网站不含个人手机号、邮箱及任何客户内部保密文件；完整投递版 PDF 与联系方式仅随正式求职渠道提供。
        </div>
      </div>
    `, "ABOUT · 2027", e.currentTarget);
  });

  drawerClose.addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);
  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!lightbox.hidden) {
      closeLightbox();
    } else if (!drawer.hidden) {
      closeDrawer();
    }
  });

  /* ---------- 7. Light / Dark Theme Toggle ---------- */
  const btnTheme = document.getElementById("btnTheme");
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    btnTheme.textContent = theme === "light" ? "深色剧场" : "画廊纯白";
    try { localStorage.setItem("jade_folio_theme", theme); } catch (_) {}
  }

  try {
    const saved = localStorage.getItem("jade_folio_theme");
    if (saved === "light" || saved === "dark") applyTheme(saved);
  } catch (_) {}

  btnTheme.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "light" ? "dark" : "light");
  });
})();
