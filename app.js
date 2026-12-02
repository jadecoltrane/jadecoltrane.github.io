(() => {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Single-Focus Showcase Stage Switcher ---------- */
  const railButtons = document.querySelectorAll(".rail-item[data-stage]");
  const stageDetailBtn = document.getElementById("stageDetailBtn");
  const detailLabels = {
    "clean-reading": "展开 Clean Reading 5 张实机与设计取舍 →",
    "obsidian-home": "展开 一页日常 实机封面与主题全貌 →",
    "ai-coach": "展开 AI Coach 3 张架构矢量图 →",
    "control-audit": "展开控制中心 9 项审查发现与选型表 →"
  };

  let synthTimers = [];
  let synthIdx = 0;
  let auditTimers = [];

  function clearSynthTimers() {
    synthTimers.forEach((id) => { clearTimeout(id); clearInterval(id); });
    synthTimers = [];
  }

  function clearAuditTimers() {
    auditTimers.forEach((id) => clearTimeout(id));
    auditTimers = [];
  }

  function switchStage(stageId) {
    if (stageId !== "obsidian-home") clearSynthTimers();
    if (stageId !== "control-audit") clearAuditTimers();

    railButtons.forEach((btn) => {
      const active = btn.dataset.stage === stageId;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    document.querySelectorAll(".stage-panel").forEach((panel) => {
      const active = panel.id === `panel-${stageId}`;
      panel.hidden = !active;
      panel.classList.toggle("active", active);
    });

    if (stageDetailBtn) {
      stageDetailBtn.dataset.case = stageId;
      stageDetailBtn.textContent = detailLabels[stageId] || "展开完整图库与设计取舍 →";
    }
  }

  railButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.stage;
      switchStage(next);
      if (next === "obsidian-home") runSynthAnimation(synthIdx);
    });
  });

  /* ---------- 2. Stage 01: Clean Reading Real Screenshot Slider ---------- */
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

  /* ---------- 3. Stage 02: 一页日常 AI Synthesis Process ---------- */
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
    }, 360));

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
      }, 24);
      synthTimers.push(iv);
    }, 820));
  }

  if (synthNoteA && DATA.homeSyntheses) {
    renderSynthInstant(0);
    btnRunSynth.addEventListener("click", () => runSynthAnimation(synthIdx));
    btnSwitchSynth.addEventListener("click", () => {
      synthIdx = (synthIdx + 1) % DATA.homeSyntheses.length;
      runSynthAnimation(synthIdx);
    });
  }

  /* ---------- 4. Stage 03: AI Coach 3-Layer Explorer ---------- */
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
        <span class="coach-tab-num">${l.num}</span>
        <span>${l.name} · ${l.role}</span>
      </button>
    `).join("");

    coachTabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-clayer]");
      if (btn) renderCoachLayer(Number(btn.dataset.clayer));
    });
    renderCoachLayer(0);
  }

  /* ---------- 4B. Stage 04: Control Center Consistency Audit (Before vs After) ---------- */
  const auditTabsEl = document.getElementById("auditTabs");
  const auditArenaEl = document.getElementById("auditArena");
  let auditToggleOn = true;
  let auditCardCount = 4;

  function renderAuditScenario(id) {
    if (!auditArenaEl || !DATA.controlAuditTabs) return;
    clearAuditTimers();
    const item = DATA.controlAuditTabs.find((t) => t.id === id) || DATA.controlAuditTabs[0];

    document.querySelectorAll(".audit-tab").forEach((t) => {
      const active = t.dataset.audit === item.id;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });

    if (item.id === "state") {
      auditArenaEl.innerHTML = `
        <div class="audit-pair">
          <div class="audit-col before">
            <div class="audit-col-head">
              <span class="audit-badge bad">现存问题</span>
              <span class="mono">${item.code}</span>
            </div>
            <h4>${item.beforeTitle}</h4>
            <div class="audit-demo-pad">
              <button class="hmi-tile-btn" id="audBeforeBtn">
                <span class="hmi-tile-ico" aria-hidden="true">◉</span>
                <span class="hmi-tile-txt"><strong>舱内部件 A</strong><em id="audBeforeSub">点击触发</em></span>
              </button>
            </div>
            <p class="audit-note">${item.beforeNote}</p>
          </div>

          <div class="audit-col after">
            <div class="audit-col-head">
              <span class="audit-badge good">优化方向</span>
              <span class="mono">开关卡片</span>
            </div>
            <h4>${item.afterTitle}</h4>
            <div class="audit-demo-pad">
              <button class="hmi-tile-btn switch ${auditToggleOn ? "is-on" : ""}" id="audAfterBtn" aria-pressed="${auditToggleOn}">
                <span class="hmi-tile-ico" aria-hidden="true">${auditToggleOn ? "●" : "○"}</span>
                <span class="hmi-tile-txt"><strong>舱内部件 A</strong><em id="audAfterSub">${auditToggleOn ? "已开启 · 持续回显" : "已关闭"}</em></span>
                <span class="hmi-switch-pill" aria-hidden="true"><i></i></span>
              </button>
            </div>
            <p class="audit-note">${item.afterNote}</p>
          </div>
        </div>
      `;

      const bBtn = document.getElementById("audBeforeBtn");
      const bSub = document.getElementById("audBeforeSub");
      if (bBtn && bSub) {
        bBtn.addEventListener("click", () => {
          bBtn.classList.add("flash");
          bSub.textContent = "已按下…随即复位，当前开合不明";
          auditTimers.push(setTimeout(() => bBtn.classList.remove("flash"), 280));
        });
      }
      const aBtn = document.getElementById("audAfterBtn");
      if (aBtn) {
        aBtn.addEventListener("click", () => {
          auditToggleOn = !auditToggleOn;
          renderAuditScenario("state");
        });
      }
      return;
    }

    if (item.id === "timeout") {
      auditArenaEl.innerHTML = `
        <div class="audit-pair">
          <div class="audit-col before">
            <div class="audit-col-head">
              <span class="audit-badge bad">现存问题</span>
              <span class="mono">${item.code}</span>
            </div>
            <h4>${item.beforeTitle}</h4>
            <div class="audit-demo-pad">
              <div class="hmi-tile-static" id="audToBefore">
                <span class="hmi-tile-ico" id="audToBeforeIco">◌</span>
                <span class="hmi-tile-txt"><strong>长链路指令 B</strong><em id="audToBeforeSub">待触发</em></span>
              </div>
            </div>
            <p class="audit-note">${item.beforeNote}</p>
          </div>

          <div class="audit-col after">
            <div class="audit-col-head">
              <span class="audit-badge good">优化方向</span>
              <span class="mono">补齐失败与重试</span>
            </div>
            <h4>${item.afterTitle}</h4>
            <div class="audit-demo-pad">
              <div class="hmi-tile-static" id="audToAfter">
                <span class="hmi-tile-ico" id="audToAfterIco">◌</span>
                <span class="hmi-tile-txt"><strong>长链路指令 B</strong><em id="audToAfterSub">点击下方模拟超时</em></span>
                <button class="tactile-key mini-btn" id="audRetryBtn" hidden>重试</button>
              </div>
            </div>
            <p class="audit-note">${item.afterNote}</p>
          </div>
        </div>
        <div class="audit-action-bar">
          <button class="tactile-key mini-btn active" id="audRunTimeout">▶ 模拟总线下发超时（&gt;500ms）</button>
        </div>
      `;

      const runBtn = document.getElementById("audRunTimeout");
      const retryBtn = document.getElementById("audRetryBtn");
      const bCard = document.getElementById("audToBefore");
      const bSub = document.getElementById("audToBeforeSub");
      const aCard = document.getElementById("audToAfter");
      const aSub = document.getElementById("audToAfterSub");

      if (runBtn) {
        runBtn.addEventListener("click", () => {
          clearAuditTimers();
          runBtn.disabled = true;
          retryBtn.hidden = true;
          bCard.className = "hmi-tile-static is-loading";
          bSub.textContent = "执行中…（无失败定义）";
          aCard.className = "hmi-tile-static is-loading";
          aSub.textContent = "执行中…（锁定防重复点击）";

          auditTimers.push(setTimeout(() => {
            bCard.className = "hmi-tile-static";
            bSub.textContent = "转圈消失，用户不知成功还是失败";
            aCard.className = "hmi-tile-static is-error";
            aSub.textContent = "指令超时 · 未收到执行器回执";
            retryBtn.hidden = false;
            runBtn.disabled = false;
          }, reducedMotion ? 120 : 850));
        });
      }
      if (retryBtn) {
        retryBtn.addEventListener("click", () => {
          clearAuditTimers();
          retryBtn.hidden = true;
          aCard.className = "hmi-tile-static is-loading";
          aSub.textContent = "重新下发中…";
          auditTimers.push(setTimeout(() => {
            aCard.className = "hmi-tile-static is-ok";
            aSub.textContent = "重试成功 · 已生效";
          }, reducedMotion ? 80 : 520));
        });
      }
      return;
    }

    if (item.id === "disabled") {
      auditArenaEl.innerHTML = `
        <div class="audit-pair">
          <div class="audit-col before">
            <div class="audit-col-head">
              <span class="audit-badge bad">现存问题</span>
              <span class="mono">${item.code}</span>
            </div>
            <h4>${item.beforeTitle}</h4>
            <div class="audit-demo-pad">
              <button class="hmi-tile-btn is-disabled" id="audDisBefore">
                <span class="hmi-tile-ico" aria-hidden="true">⊘</span>
                <span class="hmi-tile-txt"><strong>条件受限功能 C</strong><em id="audDisBeforeSub">功能失效</em></span>
              </button>
            </div>
            <p class="audit-note">${item.beforeNote}</p>
          </div>

          <div class="audit-col after">
            <div class="audit-col-head">
              <span class="audit-badge good">优化方向</span>
              <span class="mono">条件 + 恢复说明</span>
            </div>
            <h4>${item.afterTitle}</h4>
            <div class="audit-demo-pad">
              <button class="hmi-tile-btn is-disabled-clear" id="audDisAfter">
                <span class="hmi-tile-ico" aria-hidden="true">P</span>
                <span class="hmi-tile-txt"><strong>条件受限功能 C</strong><em id="audDisAfterSub">行车中不可用 · 挂 P 挡恢复</em></span>
              </button>
            </div>
            <p class="audit-note">${item.afterNote}</p>
          </div>
        </div>
      `;

      const bBtn = document.getElementById("audDisBefore");
      const bSub = document.getElementById("audDisBeforeSub");
      if (bBtn && bSub) {
        bBtn.addEventListener("click", () => {
          bSub.textContent = "功能失效（仍未说明原因，用户继续反复戳）";
        });
      }
      const aBtn = document.getElementById("audDisAfter");
      const aSub = document.getElementById("audDisAfterSub");
      if (aBtn && aSub) {
        aBtn.addEventListener("click", () => {
          aBtn.classList.add("ping");
          aSub.textContent = "轻提示：请安全停车并挂入 P 挡后开启";
          auditTimers.push(setTimeout(() => aBtn.classList.remove("ping"), 320));
        });
      }
      return;
    }

    if (item.id === "align") {
      const cards = ["A", "B", "C", "D"].slice(0, auditCardCount);
      const shifted = auditCardCount < 4;
      auditArenaEl.innerHTML = `
        <div class="audit-pair">
          <div class="audit-col before">
            <div class="audit-col-head">
              <span class="audit-badge bad">现存问题</span>
              <span class="mono">${shifted ? "触发居中跳变" : "满 4 格居左"}</span>
            </div>
            <h4>${item.beforeTitle}</h4>
            <div class="audit-demo-pad">
              <div class="align-rail ${shifted ? "is-centered" : ""}">
                ${cards.map((c) => `<span class="align-slot ${shifted ? "drifted" : ""}">${c}</span>`).join("")}
              </div>
            </div>
            <p class="audit-note">${shifted ? "删掉卡片后整排突然居中，A / B / C 坐标全部向右漂移，盲操记忆失效。" : item.beforeNote}</p>
          </div>

          <div class="audit-col after">
            <div class="audit-col-head">
              <span class="audit-badge good">优化方向</span>
              <span class="mono">固定左对齐锚点</span>
            </div>
            <h4>${item.afterTitle}</h4>
            <div class="audit-demo-pad">
              <div class="align-rail fixed">
                ${cards.map((c) => `<span class="align-slot anchored">${c}</span>`).join("")}
              </div>
            </div>
            <p class="audit-note">${shifted ? "A / B / C 留在原坐标不动，只减少末尾槽位，守住驾驶盲操肌肉记忆。" : item.afterNote}</p>
          </div>
        </div>
        <div class="audit-action-bar">
          <button class="tactile-key mini-btn ${shifted ? "" : "active"}" id="audToggleCards">
            ${shifted ? "+ 恢复第 4 张卡片（4 格）" : "− 删掉 1 张卡片，对比坐标漂移"}
          </button>
        </div>
      `;

      const toggleBtn = document.getElementById("audToggleCards");
      if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
          auditCardCount = auditCardCount === 4 ? 3 : 4;
          renderAuditScenario("align");
        });
      }
    }
  }

  if (auditTabsEl && DATA.controlAuditTabs) {
    auditTabsEl.innerHTML = DATA.controlAuditTabs.map((t, i) => `
      <button class="audit-tab ${i === 0 ? "active" : ""}" role="tab" aria-selected="${i === 0}" data-audit="${t.id}">
        <span class="audit-tab-code">${t.code}</span>
        <span>${t.name}</span>
      </button>
    `).join("");

    auditTabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-audit]");
      if (btn) renderAuditScenario(btn.dataset.audit);
    });
    renderAuditScenario("state");
  }

  /* ---------- 5. Interactive Micro-Demos Mounted Inside Case Drawers ---------- */
  const voiceOrder = ["idle", "listening", "speaking", "interrupted"];
  let drawerVoiceIdx = 0;

  function renderCaseMicroDemo(caseId) {
    if (caseId === "daily-english") {
      drawerVoiceIdx = 0;
      const init = DATA.voiceStates.idle;
      return `
        <div class="drawer-sec">
          <h3>交互微件试玩 · Live Voice 实时语音状态机</h3>
          <div class="drawer-demo-box">
            <div class="voice-stage">
              <div class="voice-top">
                <strong>Maya · 街角咖啡馆</strong>
                <span class="mono" id="dVoiceTimer">${init.timer}</span>
              </div>
              <div class="voice-chips">
                <span class="v-chip" id="dChip1">catch up</span>
                <span class="v-chip" id="dChip2">no rush</span>
                <span class="v-chip" id="dChip3">wind down</span>
              </div>
              <button class="orb-btn" id="dVoiceOrb" aria-label="切换实时语音模拟状态">
                <span class="orb-bar"></span><span class="orb-bar"></span><span class="orb-bar"></span><span class="orb-bar"></span><span class="orb-bar"></span>
              </button>
              <div class="voice-caption" id="dVoiceCaption">${init.caption}</div>
              <div class="voice-controls">
                <button class="mini-btn active" data-dvstate="idle">待机</button>
                <button class="mini-btn" data-dvstate="listening">我在说</button>
                <button class="mini-btn" data-dvstate="speaking">Maya 说</button>
                <button class="mini-btn" data-dvstate="interrupted">插话打断</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (caseId === "festival-hmi") {
      const init = DATA.hmiStates.normal;
      return `
        <div class="drawer-sec">
          <h3>交互微件试玩 · 系统事件仲裁示意（2026 复盘模型）</h3>
          <div class="hmi-bp-box">
            <div class="hmi-bp-top">
              <span id="dHmiRule" class="hmi-bp-rule">${init.rule}</span>
              <span id="dHmiStatus" class="hmi-bp-status">${init.status}</span>
            </div>
            <div class="hmi-bp-screens">
              <div class="hmi-bp-screen">
                <div class="hmi-bp-statusbar">
                  <span>状态栏 · 动效禁区</span>
                  <span>10:08 · D</span>
                </div>
                <div class="hmi-bp-main">
                  <svg class="hmi-bp-map" viewBox="0 0 360 130" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M12 115 L125 66 L228 76 L345 18" fill="none" stroke="currentColor" stroke-width="4" opacity="0.22"/>
                    <path d="M90 6 L112 124 M236 6 L254 124" fill="none" stroke="currentColor" stroke-width="1.4" opacity="0.12"/>
                  </svg>
                  <div class="${init.eventCls}" id="dSysBanner">${init.eventText}</div>
                  <div class="${init.eggCls}" id="dEasterEgg">
                    <strong>节日彩蛋挂件</strong>
                    <span id="dEggSub">${init.eggSub}</span>
                  </div>
                </div>
                <div class="hmi-bp-dock">
                  <span>导航</span><span>空调 22°</span><span>媒体</span><em>DOCK 保护区</em>
                </div>
              </div>
              <div class="hmi-bp-screen hmi-bp-passenger">
                <div class="hmi-bp-pass-top">PASSENGER · 副驾联屏</div>
                <div class="hmi-bp-pass-body" id="dPassBody">${init.passBody}</div>
                <div class="hmi-bp-pass-status" id="dPassStatus">${init.passStatus}</div>
              </div>
            </div>
            <div class="hmi-bp-tabs" role="group" aria-label="触发车机事件模拟">
              <button class="hmi-bp-tab active" data-dhmi="normal">
                <span class="t-lvl">L1 · 继续</span>
                <span class="t-name">轻量状态</span>
              </button>
              <button class="hmi-bp-tab" data-dhmi="map">
                <span class="t-lvl">L2 · 弱化</span>
                <span class="t-name">拖动地图</span>
              </button>
              <button class="hmi-bp-tab" data-dhmi="voice">
                <span class="t-lvl">L3 · 暂停</span>
                <span class="t-name">语音唤醒</span>
              </button>
              <button class="hmi-bp-tab" data-dhmi="sos">
                <span class="t-lvl">L4 · 终止</span>
                <span class="t-name">安全预警</span>
              </button>
            </div>
            <div class="hmi-bp-explain" id="dHmiExplain">${init.explain}</div>
          </div>
        </div>
      `;
    }

    if (caseId === "hmi-case03") {
      wxMode = "panoramic";
      wxSelectedAux = ["weather", "date"];
      wxBlockedId = "";
      wxPermDenied = false;
      return `
        <div class="drawer-sec">
          <h3>交互微件试玩 · 单屏 / 长联屏切换与 2 项上限防错</h3>
          <div class="wx-demo-box" id="wxDemoBox">${renderWeatherDemoInner()}</div>
        </div>
      `;
    }

    return "";
  }

  let wxMode = "panoramic";
  let wxSelectedAux = ["weather", "date"];
  let wxBlockedId = "";
  let wxPermDenied = false;

  function renderWeatherDemoInner() {
    const cfg = DATA.weatherDemo;
    if (!cfg) return "";
    const modeInfo = cfg.modes[wxMode];
    const selectedChips = cfg.auxOptions
      .filter((o) => wxSelectedAux.includes(o.id))
      .map((o) => `<span class="wx-aux-chip">${o.preview}</span>`)
      .join("");

    const screenHtml = wxMode === "panoramic"
      ? `
        <div class="wx-toast" id="wxLimitToast" ${wxBlockedId ? "" : "hidden"}>! 你必须移除一个辅助信息才能添加</div>
        <div class="wx-preview-panoramic">
          <div class="wx-main-block">06/18  08:30</div>
          <div class="wx-aux-row">${selectedChips || '<span class="wx-aux-chip">未选辅助信息</span>'}</div>
        </div>
        <div class="wx-aux-grid">
          ${cfg.auxOptions.map((o) => {
            const checked = wxSelectedAux.includes(o.id);
            const blocked = wxBlockedId === o.id;
            return `
              <button class="wx-aux-toggle ${checked ? "checked" : ""} ${blocked ? "blocked" : ""}" data-wx-aux="${o.id}">
                <span>${o.label}</span>
                <span class="mono">${checked ? "✓" : (blocked ? "!" : "+")}</span>
              </button>
            `;
          }).join("")}
        </div>
      `
      : `
        <div class="wx-single-view">
          <div class="wx-single-pop ${wxPermDenied ? "perm" : ""}">
            ${wxPermDenied
              ? `<strong>定位未授权</strong><span>进入位置权限授权引导，不误报成天气数据加载失败。</span>`
              : `<strong>26° 多云</strong><span>示例城市 · H:28° L:20° · 09时 27° / 10时 28°</span>`
            }
          </div>
          <div class="wx-single-unit">
            <strong>08:30</strong>
            <span>单屏整体组件</span>
          </div>
        </div>
        <div>
          <button class="tactile-key mini-btn ${wxPermDenied ? "active" : ""}" data-wx-perm="toggle">
            ${wxPermDenied ? "恢复定位授权 · 查看天气小窗" : "模拟定位未授权 · 查看权限边界"}
          </button>
        </div>
      `;

    return `
      <div class="wx-demo-head">
        <div class="wx-mode-switch" role="tablist" aria-label="切换屏幕形态">
          <button class="wx-mode-btn ${wxMode === "panoramic" ? "active" : ""}" role="tab" aria-selected="${wxMode === "panoramic"}" data-wx-mode="panoramic">长联屏 · 方案二</button>
          <button class="wx-mode-btn ${wxMode === "single" ? "active" : ""}" role="tab" aria-selected="${wxMode === "single"}" data-wx-mode="single">单屏基线</button>
        </div>
        <span class="wx-count">${wxMode === "panoramic" ? `辅助信息 ${wxSelectedAux.length} / 2` : "单屏整体封装"}</span>
      </div>
      <div class="wx-screen">${screenHtml}</div>
      <div class="wx-foot-note">${modeInfo.summary} ${modeInfo.limitHint}</div>
    `;
  }

  function updateWeatherDemo() {
    const box = document.getElementById("wxDemoBox");
    if (box) box.innerHTML = renderWeatherDemoInner();
  }

  function setDrawerVoiceState(key) {
    const s = DATA.voiceStates[key];
    if (!s) return;
    drawerVoiceIdx = voiceOrder.indexOf(key);
    const timer = document.getElementById("dVoiceTimer");
    const cap = document.getElementById("dVoiceCaption");
    const orb = document.getElementById("dVoiceOrb");
    if (!timer || !cap || !orb) return;
    timer.textContent = s.timer;
    cap.textContent = s.caption;
    orb.className = "orb-btn " + s.cls;
    [1, 2, 3].forEach((n, i) => {
      const el = document.getElementById("dChip" + n);
      if (el) el.classList.toggle("hit", Boolean(s.chips[i]));
    });
    document.querySelectorAll("[data-dvstate]").forEach((b) => {
      b.classList.toggle("active", b.dataset.dvstate === key);
    });
  }

  function setDrawerHmiState(key) {
    const s = DATA.hmiStates[key];
    if (!s) return;
    const rule = document.getElementById("dHmiRule");
    const status = document.getElementById("dHmiStatus");
    const egg = document.getElementById("dEasterEgg");
    const sub = document.getElementById("dEggSub");
    const banner = document.getElementById("dSysBanner");
    const passBody = document.getElementById("dPassBody");
    const passStatus = document.getElementById("dPassStatus");
    const explain = document.getElementById("dHmiExplain");
    if (!rule || !egg || !sub || !banner) return;
    rule.textContent = s.rule;
    rule.classList.toggle("danger", Boolean(s.danger));
    if (status) {
      status.textContent = s.status;
      status.classList.toggle("danger", Boolean(s.danger));
    }
    egg.className = s.eggCls;
    sub.textContent = s.eggSub;
    banner.className = s.eventCls;
    banner.textContent = s.eventText;
    if (passBody) passBody.textContent = s.passBody;
    if (passStatus) {
      passStatus.textContent = s.passStatus;
      passStatus.classList.toggle("danger", Boolean(s.danger));
    }
    if (explain) explain.textContent = s.explain;
    document.querySelectorAll("[data-dhmi]").forEach((b) => {
      b.classList.toggle("active", b.dataset.dhmi === key);
    });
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

    if (e.target.closest("#dVoiceOrb")) {
      setDrawerVoiceState(voiceOrder[(drawerVoiceIdx + 1) % voiceOrder.length]);
      return;
    }

    const dvBtn = e.target.closest("[data-dvstate]");
    if (dvBtn) {
      setDrawerVoiceState(dvBtn.dataset.dvstate);
      return;
    }

    const dhmiBtn = e.target.closest("[data-dhmi]");
    if (dhmiBtn) {
      setDrawerHmiState(dhmiBtn.dataset.dhmi);
      return;
    }

    const wxModeBtn = e.target.closest("[data-wx-mode]");
    if (wxModeBtn) {
      wxMode = wxModeBtn.dataset.wxMode;
      wxBlockedId = "";
      updateWeatherDemo();
      return;
    }

    const wxAuxBtn = e.target.closest("[data-wx-aux]");
    if (wxAuxBtn) {
      const id = wxAuxBtn.dataset.wxAux;
      if (wxSelectedAux.includes(id)) {
        wxSelectedAux = wxSelectedAux.filter((x) => x !== id);
        wxBlockedId = "";
      } else if (wxSelectedAux.length >= 2) {
        wxBlockedId = id;
      } else {
        wxSelectedAux = [...wxSelectedAux, id];
        wxBlockedId = "";
      }
      updateWeatherDemo();
      return;
    }

    if (e.target.closest("[data-wx-perm]")) {
      wxPermDenied = !wxPermDenied;
      updateWeatherDemo();
      return;
    }

    const caseBtn = e.target.closest("[data-case]");
    if (!caseBtn) return;
    const caseId = caseBtn.dataset.case;
    const c = DATA.cases[caseId];
    if (!c) return;

    openDrawer(`
      <div>
        <h2 class="drawer-title" id="drawerTitle">${c.title}</h2>
        <p class="drawer-sub">${c.sub}</p>
      </div>
      <div class="drawer-facts">
        ${c.facts.map(([k, v]) => `<div><div class="fact-k">${k}</div><div class="fact-v">${v}</div></div>`).join("")}
      </div>
      ${renderCaseMicroDemo(caseId)}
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
          上半区让面试官 10 秒扫完主力产品与系统案例，点进去能直接玩对应微件、看实机大图；下半区做成安静的单一展台，一次只呈现一件独立小项目，保持整页一致的呼吸感。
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
    if (!lightbox.hidden) closeLightbox();
    else if (!drawer.hidden) closeDrawer();
  });

  /* ---------- 7. Hero Specimen Monitor Channel Switcher ---------- */
  const MONITOR_CHANNELS = {
    "daily-english": {
      ch: "CH.01 · DAILY ENGLISH",
      dotCls: "led-dot led-cobalt",
      accentVar: "var(--sig-cobalt)",
      tag: "AI VOICE PWA · 2026",
      title: "Daily English 商业级 AI 口语产品",
      desc: "从单用户练习页到带连续剧情、实时 AI 语音陪练与防积压调度的商业级英语口语产品。",
      meta: "React · Gemini Live · 10P"
    },
    "festival-hmi": {
      ch: "CH.02 · FESTIVAL HMI",
      dotCls: "led-dot led-teal",
      accentVar: "var(--sig-teal)",
      tag: "AUTOMOTIVE HMI · 2025",
      title: "车机节日彩蛋系统交互规范",
      desc: "在中控与副驾双屏定义叠加边界、相对层级与 L1–L4 系统事件仲裁规则，面向 6 个节日统一规划。",
      meta: "双屏线框 · L1–L4 微件 · 5P"
    },
    "hmi-case03": {
      ch: "CH.03 · WEATHER HMI",
      dotCls: "led-dot led-amber",
      accentVar: "var(--sig-amber)",
      tag: "CROSS-SCREEN HMI · 2025–2026",
      title: "时间天气组件跨屏交互适配",
      desc: "单屏到长联屏三套组件组织对比，独立拆分方案获评审采纳并双端上线，补齐 2 项上限防错与权限分离。",
      meta: "双端上线 · 交互微件 · 5P"
    }
  };

  const monCh = document.getElementById("monCh");
  const monDot = document.getElementById("monDot");
  const monTag = document.getElementById("monTag");
  const monTitle = document.getElementById("monTitle");
  const monDesc = document.getElementById("monDesc");
  const monMeta = document.getElementById("monMeta");
  const monOpenBtn = document.getElementById("monOpenBtn");
  const chKeys = document.querySelectorAll(".ch-key[data-ch]");

  function selectMonitorChannel(caseId) {
    const item = MONITOR_CHANNELS[caseId];
    if (!item || !monCh) return;
    monCh.textContent = item.ch;
    monCh.style.color = item.accentVar;
    monDot.className = item.dotCls;
    monTag.textContent = item.tag;
    monTitle.textContent = item.title;
    monDesc.textContent = item.desc;
    monMeta.textContent = item.meta;
    monOpenBtn.dataset.case = caseId;
    monOpenBtn.style.color = item.accentVar;
    chKeys.forEach((btn) => {
      const active = btn.dataset.ch === caseId;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  }

  chKeys.forEach((btn) => {
    btn.addEventListener("click", () => selectMonitorChannel(btn.dataset.ch));
  });

  document.querySelectorAll(".work-item[data-case]").forEach((row) => {
    row.addEventListener("mouseenter", () => {
      if (MONITOR_CHANNELS[row.dataset.case]) selectMonitorChannel(row.dataset.case);
    });
  });

  /* ---------- 8. Light / Dark Theme Toggle ---------- */
  const btnTheme = document.getElementById("btnTheme");
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    btnTheme.textContent = theme === "light" ? "钛黑暗房" : "白瓷纯白";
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

  selectMonitorChannel("daily-english");
  switchStage("clean-reading");
})();
