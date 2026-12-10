// 四年級寶可夢速成拔河大賽 — 核心遊戲、多點觸控與擬真拔河物理引擎
(function() {
  "use strict";

  const CFG = window.TUG_CONFIG;
  const $ = (id) => document.getElementById(id);

  // ==================== Web Audio API 音訊引擎（AudioBuffer 預載緩衝池 + HTMLAudio 備援） ====================
  const SoundFX = (function() {
    let ctx = null;
    let enabled = false; // 預設關閉（靜音），由老師手動開啟
    let preloadStarted = false;
    const buffers = {};
    const htmlAudioFallback = {};
    let currentBgmKey = null;
    let currentBgmNode = null;
    let currentBgmGain = null;
    let currentBgmHtml = null;
    let lastDangerAt = 0;

    function getAssets() {
      return (CFG && CFG.AUDIO_ASSETS) || {};
    }

    function getVols() {
      return (CFG && CFG.AUDIO_VOLUMES) || { BGM: 0.42, SFX: 0.95 };
    }

    function ensureCtx() {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) ctx = new AC();
      }
      if (ctx && ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    async function preloadAll() {
      if (preloadStarted) return;
      preloadStarted = true;
      const assets = getAssets();
      const c = ensureCtx();
      const entries = Object.entries(assets);
      await Promise.all(entries.map(async ([key, url]) => {
        // 預先準備 HTMLAudio 備援（確保本地 file:// 開啟時也能播）
        try {
          const a = new Audio(url);
          a.preload = "auto";
          htmlAudioFallback[key] = a;
        } catch (_) {}
        if (!c) return;
        try {
          const res = await fetch(url);
          if (!res.ok) return;
          const arrBuf = await res.arrayBuffer();
          buffers[key] = await c.decodeAudioData(arrBuf);
        } catch (err) {
          // 若於 file:// 環境無法 fetch，自動使用 HTMLAudio 備援
        }
      }));
      // 若預載完成時遊戲正在進行且音效已開啟，補播 BGM
      if (enabled && state.running && !currentBgmNode && !currentBgmHtml) {
        syncBgmForState();
      }
    }

    function playSfx(key, volScale = 1.0) {
      if (!enabled) return;
      const c = ensureCtx();
      const gainVal = Math.min(1.0, getVols().SFX * volScale);
      if (c && buffers[key]) {
        try {
          const src = c.createBufferSource();
          const gain = c.createGain();
          src.buffer = buffers[key];
          gain.gain.setValueAtTime(gainVal, c.currentTime);
          src.connect(gain);
          gain.connect(c.destination);
          src.start(0);
          return;
        } catch (_) {}
      }
      // HTMLAudio 備援播放
      const url = getAssets()[key];
      if (url) {
        try {
          const a = new Audio(url);
          a.volume = gainVal;
          a.play().catch(() => {});
        } catch (_) {}
      }
    }

    function stopBgm() {
      if (currentBgmNode) {
        try {
          if (currentBgmGain && ctx) {
            currentBgmGain.gain.setTargetAtTime(0.001, ctx.currentTime, 0.05);
          }
          currentBgmNode.stop(ctx ? ctx.currentTime + 0.12 : 0);
        } catch (_) {}
        currentBgmNode = null;
        currentBgmGain = null;
      }
      if (currentBgmHtml) {
        try {
          currentBgmHtml.pause();
          currentBgmHtml.currentTime = 0;
        } catch (_) {}
        currentBgmHtml = null;
      }
      currentBgmKey = null;
    }

    function playBgm(key) {
      if (!enabled) {
        currentBgmKey = null;
        return;
      }
      if (currentBgmKey === key && (currentBgmNode || currentBgmHtml)) return;
      stopBgm();
      currentBgmKey = key;
      const c = ensureCtx();
      const bgmVol = getVols().BGM;

      if (c && buffers[key]) {
        try {
          const src = c.createBufferSource();
          const gain = c.createGain();
          src.buffer = buffers[key];
          src.loop = true;
          gain.gain.setValueAtTime(0.01, c.currentTime);
          gain.gain.linearRampToValueAtTime(bgmVol, c.currentTime + 0.35);
          src.connect(gain);
          gain.connect(c.destination);
          src.start(0);
          currentBgmNode = src;
          currentBgmGain = gain;
          return;
        } catch (_) {}
      }
      // HTMLAudio 循環備援
      const url = getAssets()[key];
      if (url) {
        try {
          const a = new Audio(url);
          a.loop = true;
          a.volume = bgmVol;
          a.play().catch(() => {});
          currentBgmHtml = a;
        } catch (_) {}
      }
    }

    function syncBgmForState() {
      if (!enabled || !state.running) {
        stopBgm();
        return;
      }
      const inDanger = Math.abs(state.ropeTarget) >= (state.winSteps - 2);
      const isSprint = state.suddenDeath || state.timeLeft <= 10 || inDanger;
      playBgm(isSprint ? "bgm_final_sprint" : "bgm_gym_battle");
    }

    return {
      isEnabled: () => enabled,
      preload: preloadAll,
      toggle: () => {
        enabled = !enabled;
        if (enabled) {
          ensureCtx();
          preloadAll().then(() => {
            if (enabled && state.running) syncBgmForState();
          });
          if (state.running) syncBgmForState();
        } else {
          stopBgm();
        }
        return enabled;
      },
      tap: () => playSfx("se_key_tap", 0.78),
      correct: (isCombo) => playSfx(isCombo ? "se_combo_power" : "se_pull_correct", 1.0),
      wrong: () => playSfx("se_wrong_slip", 0.92),
      tick: () => playSfx("se_countdown_beep", 0.90),
      matchStart: () => playSfx("se_match_start", 1.0),
      danger: () => {
        const now = performance.now();
        if (now - lastDangerAt > 2800) {
          lastDangerAt = now;
          playSfx("se_danger_alert", 0.95);
        }
      },
      win: () => {
        stopBgm();
        playSfx("se_victory_fanfare", 1.0);
      },
      syncBgm: syncBgmForState,
      stopBgm
    };
  })();

  // ==================== 遊戲狀態 ====================
  const state = {
    running: false,
    suddenDeath: false,
    durationSec: CFG.DEFAULT_DURATION_SEC,
    timeLeft: CFG.DEFAULT_DURATION_SEC,
    winSteps: CFG.DEFAULT_WIN_STEPS,
    modeValue: "AUX_ALL",
    pool: [],

    // 拔河物理狀態：ropeTarget 介於 [-winSteps, +winSteps]，負值偏向 A 隊（左），正值偏向 B 隊（右）
    ropeTarget: 0,
    ropePos: 0,
    ropeVel: 0,
    heaveTimerA: 0,
    heaveTimerB: 0,
    particles: [],
    floatingTexts: [],

    // 道館場地與寶可夢配對
    gymIndex: -1,
    pairIndex: 0,
    leftPoke: CFG.POKEMON_PAIRS[0].left,
    rightPoke: CFG.POKEMON_PAIRS[0].right,

    // 1-36 學號抽籤（Zero-PII）
    teamSize: CFG.DEFAULT_TEAM_SIZE,
    absentSet: new Set(),
    playedSet: new Set(),
    noRepeatDraw: true,
    teamANums: [1, 2],
    teamBNums: [3, 4],

    // 雙方玩家狀態
    players: {
      A: { score: 0, correct: 0, wrong: 0, wrongStreak: 0, combo: 0, maxCombo: 0, q: null, input: "", lockedUntil: 0, bag: [] },
      B: { score: 0, correct: 0, wrong: 0, wrongStreak: 0, combo: 0, maxCombo: 0, q: null, input: "", lockedUntil: 0, bag: [] }
    },
    mistakes: new Map(), // key -> { label, code, radicals, count }
    timerInterval: null,
    rafId: null
  };

  // ==================== 24 字根鍵盤建構 ====================
  const GROUP_CLASS = {
    "哲理類": "grp-phil",
    "筆畫類": "grp-stroke",
    "筆劃類": "grp-stroke",
    "人體類": "grp-body",
    "人身類": "grp-body",
    "字形類": "grp-shape"
  };

  function buildKeyboard(side) {
    const container = $(side === "A" ? "keyboardA" : "keyboardB");
    container.innerHTML = "";
    for (const item of window.CANGJIE_KEYS.list) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `rad-key ${GROUP_CLASS[item.group] || ""}`;
      btn.dataset.key = item.key;
      btn.dataset.side = side;
      btn.innerHTML = `<span class="rk-zh">${item.name}</span><span class="rk-en">${item.key}</span>`;

      // 真多點觸控：使用 pointerdown 立即觸發，不互相搶奪
      btn.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        btn.classList.add("is-pressed");
        handleKeyInput(side, item.key, btn);
        setTimeout(() => btn.classList.remove("is-pressed"), 110);
      });
      container.appendChild(btn);
    }
  }

  // ==================== 題庫洗牌與出題 ====================
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function nextQuestion(side) {
    const p = state.players[side];
    if (p.bag.length === 0) {
      p.bag = shuffle(state.pool);
    }
    p.q = p.bag.pop() || null;
    p.input = "";
    p.wrongStreak = 0;
    renderPlayerPrompt(side);
  }

  function renderPlayerPrompt(side) {
    const p = state.players[side];
    const glyphEl = $(side === "A" ? "promptGlyphA" : "promptGlyphB");
    const slotsEl = $(side === "A" ? "slotsA" : "slotsB");
    const comboEl = $(side === "A" ? "comboA" : "comboB");

    if (!p.q) {
      glyphEl.textContent = "準備";
      slotsEl.innerHTML = "";
      return;
    }

    if (p.q.kind === "aux") {
      glyphEl.innerHTML = p.q.promptSvg;
    } else {
      glyphEl.textContent = p.q.char;
    }

    const reqLen = p.q.answerCode.length;
    slotsEl.innerHTML = "";
    for (let i = 0; i < reqLen; i++) {
      const ch = p.input[i] || "";
      const div = document.createElement("div");
      div.className = "code-slot" + (ch ? " filled" : "");
      div.textContent = ch ? window.codeToRadicals(ch) : (reqLen === 1 ? "根" : (i === 0 ? "首" : "尾"));
      slotsEl.appendChild(div);
    }

    if (p.combo >= CFG.COMBO_THRESHOLD) {
      comboEl.textContent = `🔥 ${p.combo} 連擊 (拉力×1.5)`;
      comboEl.className = "combo-badge hot";
    } else if (p.combo > 0) {
      comboEl.textContent = `連擊 ${p.combo}`;
      comboEl.className = "combo-badge";
    } else {
      comboEl.textContent = "準備發力";
      comboEl.className = "combo-badge";
    }
  }

  function setFeedback(side, text, cls) {
    const el = $(side === "A" ? "feedbackA" : "feedbackB");
    el.textContent = text;
    el.className = "feedback-strip" + (cls ? " " + cls : "");
  }

  // ==================== 作答判定與物理施力 ====================
  function handleKeyInput(side, key, btnEl) {
    if (!state.running) return;
    const p = state.players[side];
    const now = performance.now();
    if (!p.q || now < p.lockedUntil) return;

    SoundFX.tap();
    p.input += key;
    renderPlayerPrompt(side);

    const reqLen = p.q.answerCode.length;
    if (p.input.length < reqLen) return;

    if (p.input === p.q.answerCode) {
      // 答對！
      p.correct++;
      p.combo++;
      if (p.combo > p.maxCombo) p.maxCombo = p.combo;
      const isPower = p.combo >= CFG.COMBO_THRESHOLD;
      const pullForce = isPower ? CFG.COMBO_MULTIPLIER : 1.0;
      p.score += isPower ? 15 : 10;

      if (btnEl) {
        btnEl.classList.add("is-correct-flash");
        setTimeout(() => btnEl.classList.remove("is-correct-flash"), 220);
      }

      SoundFX.correct(isPower);
      setFeedback(side, isPower ? `⚡ 暴擊發力！${p.q.answerRadicals} (${p.q.answerCode})` : `✅ 正確！${p.q.answerRadicals} (${p.q.answerCode})`, "ok");

      // 拔河施力：A 隊向左（負），B 隊向右（正）
      if (side === "A") {
        state.ropeTarget = Math.max(-state.winSteps, state.ropeTarget - pullForce);
        state.ropeVel -= pullForce * 0.42;
        state.heaveTimerA = 260;
        spawnBurst("A", isPower);
      } else {
        state.ropeTarget = Math.min(state.winSteps, state.ropeTarget + pullForce);
        state.ropeVel += pullForce * 0.42;
        state.heaveTimerB = 260;
        spawnBurst("B", isPower);
      }

      updateScoreHud();
      if (Math.abs(state.ropeTarget) >= (state.winSteps - 2) && Math.abs(state.ropeTarget) < state.winSteps) {
        SoundFX.danger();
        SoundFX.syncBgm();
      }

      // 檢查驟死賽或拉過終點線
      if (state.suddenDeath) {
        finishMatch(side, "黃金一題驟死賽獲勝！");
        return;
      }
      if (state.ropeTarget <= -state.winSteps) {
        finishMatch("A", "強勢拉過終點線完勝！");
        return;
      }
      if (state.ropeTarget >= state.winSteps) {
        finishMatch("B", "強勢拉過終點線完勝！");
        return;
      }

      nextQuestion(side);
    } else {
      // 答錯：防盲按鎖定 0.8s，同題連續答錯 3 次才顯示正確答案
      p.wrong++;
      p.wrongStreak = (p.wrongStreak || 0) + 1;
      p.combo = 0;
      p.lockedUntil = now + CFG.WRONG_LOCK_MS;
      p.input = "";

      if (btnEl) {
        btnEl.classList.add("is-wrong-flash");
        setTimeout(() => btnEl.classList.remove("is-wrong-flash"), 300);
      }

      SoundFX.wrong();
      const panel = $(side === "A" ? "panelA" : "panelB");
      panel.classList.remove("locked");
      void panel.offsetWidth;
      panel.classList.add("locked");

      const actor = $(side === "A" ? "actorLeft" : "actorRight");
      actor.classList.remove("slip-anim");
      void actor.offsetWidth;
      actor.classList.add("slip-anim");

      const revealLimit = CFG.REVEAL_ANSWER_AFTER_WRONG || 3;
      if (p.wrongStreak >= revealLimit) {
        setFeedback(side, `❌ 正確答案：${p.q.answerRadicals} (${p.q.answerCode})`, "err");
      } else {
        setFeedback(side, `❌ 再想想！（已錯 ${p.wrongStreak}/${revealLimit} 次）`, "err");
      }

      // 記錄本局錯題供賽後講評
      const mKey = p.q.kind === "aux" ? `aux_${p.q.shapeId}` : `char_${p.q.char}`;
      const existing = state.mistakes.get(mKey);
      if (existing) {
        existing.count++;
      } else {
        state.mistakes.set(mKey, {
          kind: p.q.kind,
          char: p.q.char || "",
          svg: p.q.promptSvg || "",
          code: p.q.answerCode,
          radicals: p.q.answerRadicals,
          count: 1
        });
      }

      renderPlayerPrompt(side);
      setTimeout(() => {
        if (state.running) renderPlayerPrompt(side);
      }, CFG.WRONG_LOCK_MS);
    }
  }

  // ==================== 拔河 Canvas 動態繩索與粒子物理引擎 ====================
  function spawnBurst(side, isPower) {
    const canvas = $("tugCanvas");
    const w = canvas.width;
    const h = canvas.height;
    const norm = state.ropePos / state.winSteps;
    const centerX = w * 0.5 + norm * (w * 0.24);
    const originX = side === "A" ? centerX - 180 : centerX + 180;
    const originY = h * 0.72;
    const color = side === "A" ? (isPower ? "#FACC15" : "#3B82F6") : (isPower ? "#FACC15" : "#EF4444");

    for (let i = 0; i < (isPower ? 18 : 10); i++) {
      const ang = (side === "A" ? Math.PI : 0) + (Math.random() - 0.5) * 1.4;
      const spd = 2.5 + Math.random() * (isPower ? 7 : 4.5);
      state.particles.push({
        x: originX + (Math.random() - 0.5) * 30,
        y: originY + (Math.random() - 0.5) * 24,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 2.2,
        r: 4 + Math.random() * (isPower ? 6 : 4),
        life: 1.0,
        color
      });
    }

    state.floatingTexts.push({
      x: originX,
      y: h * 0.42,
      text: isPower ? "⚡ 連擊發力 ×1.5!" : "💪 拉近 1 格!",
      color: isPower ? "#FEF08A" : "#FFFFFF",
      stroke: side === "A" ? "#1E3A8A" : "#991B1B",
      life: 1.0
    });
  }

  function resizeCanvas() {
    const arena = $("arenaSection");
    const canvas = $("tugCanvas");
    if (!arena || !canvas) return;
    canvas.width = arena.clientWidth;
    canvas.height = arena.clientHeight;
  }

  function renderArenaFrame(ts) {
    const canvas = $("tugCanvas");
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;

    // 彈性物理更新（Spring-Damper）
    const k = 0.14;
    const damp = 0.78;
    const force = (state.ropeTarget - state.ropePos) * k;
    state.ropeVel = (state.ropeVel + force) * damp;
    state.ropePos += state.ropeVel;

    // 持續角力微震（模擬真實拔河的拉扯感）
    const jitter = state.running ? Math.sin(ts * 0.028) * 3.5 + Math.sin(ts * 0.061) * 1.8 : 0;
    const maxShiftPx = w * 0.24; // 對應左右終點線（24% 與 76%）
    const shiftPx = (state.ropePos / state.winSteps) * maxShiftPx + jitter;

    // 移動寶可夢組合容器
    const rig = $("tugRig");
    rig.style.transform = `translateX(calc(-50% + ${shiftPx.toFixed(1)}px))`;

    // 角色發力發光與連擊光環
    if (state.heaveTimerA > 0) state.heaveTimerA -= 16;
    if (state.heaveTimerB > 0) state.heaveTimerB -= 16;
    const actorL = $("actorLeft");
    const actorR = $("actorRight");
    actorL.classList.toggle("heave-left", state.heaveTimerA > 0);
    actorR.classList.toggle("heave-right", state.heaveTimerB > 0);
    actorL.classList.toggle("combo-aura", state.players.A.combo >= CFG.COMBO_THRESHOLD);
    actorR.classList.toggle("combo-aura", state.players.B.combo >= CFG.COMBO_THRESHOLD);

    // 危機警報（接近終點最後 2 格）
    const arena = $("arenaSection");
    arena.classList.toggle("danger-left", state.running && state.ropeTarget <= -(state.winSteps - 2));
    arena.classList.toggle("danger-right", state.running && state.ropeTarget >= (state.winSteps - 2));

    // 更新底部進度條
    const bluePct = Math.max(4, Math.min(96, 50 - (state.ropePos / state.winSteps) * 50));
    $("tugMeterBlue").style.width = `${bluePct.toFixed(1)}%`;

    // 繪製繩索、張力微彎、中央紅旗、粒子與浮動文字
    ctx.clearRect(0, 0, w, h);
    const centerX = w * 0.5 + shiftPx;
    const ropeY = h - 90;
    const leftHandX = centerX - 210;
    const rightHandX = centerX + 210;
    const ropeSag = state.running ? Math.sin(ts * 0.04) * 3.2 : 5;

    // 繩索陰影
    ctx.beginPath();
    ctx.moveTo(leftHandX - 55, ropeY + 6);
    ctx.quadraticCurveTo(centerX, ropeY + 6 + ropeSag, rightHandX + 55, ropeY + 6);
    ctx.strokeStyle = "rgba(15, 23, 42, 0.25)";
    ctx.lineWidth = 14;
    ctx.lineCap = "round";
    ctx.stroke();

    // 主麻繩外框
    ctx.beginPath();
    ctx.moveTo(leftHandX - 55, ropeY);
    ctx.quadraticCurveTo(centerX, ropeY + ropeSag, rightHandX + 55, ropeY);
    ctx.strokeStyle = "#78350F";
    ctx.lineWidth = 14;
    ctx.lineCap = "round";
    ctx.stroke();

    // 麻繩內部紋理
    ctx.beginPath();
    ctx.moveTo(leftHandX - 55, ropeY);
    ctx.quadraticCurveTo(centerX, ropeY + ropeSag, rightHandX + 55, ropeY);
    ctx.strokeStyle = "#F59E0B";
    ctx.lineWidth = 8;
    ctx.setLineDash([12, 8]);
    ctx.lineDashOffset = -(ts * 0.03) * (state.ropeVel >= 0 ? 1 : -1);
    ctx.stroke();
    ctx.setLineDash([]);

    // 中央紅白蝴蝶結／紅旗標記
    const flagY = ropeY + ropeSag * 0.5;
    ctx.save();
    ctx.translate(centerX, flagY);
    const flagSwing = Math.sin(ts * 0.02) * 0.14 - state.ropeVel * 0.08;
    ctx.rotate(flagSwing);
    // 旗幟飄帶
    ctx.beginPath();
    ctx.moveTo(-6, 4);
    ctx.lineTo(-16, 36);
    ctx.lineTo(0, 28);
    ctx.lineTo(16, 36);
    ctx.lineTo(6, 4);
    ctx.closePath();
    ctx.fillStyle = "#EF4444";
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "#7F1D1D";
    ctx.stroke();
    // 繩結圓點
    ctx.beginPath();
    ctx.arc(0, 0, 11, 0, Math.PI * 2);
    ctx.fillStyle = "#FEF08A";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#DC2626";
    ctx.stroke();
    ctx.restore();

    // 粒子特效更新與繪製
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const pt = state.particles[i];
      pt.x += pt.vx;
      pt.y += pt.vy;
      pt.vy += 0.22;
      pt.life -= 0.032;
      if (pt.life <= 0) {
        state.particles.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = pt.life;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r * pt.life, 0, Math.PI * 2);
      ctx.fillStyle = pt.color;
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "#0F172A";
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // 浮動文字更新與繪製
    for (let i = state.floatingTexts.length - 1; i >= 0; i--) {
      const ft = state.floatingTexts[i];
      ft.y -= 1.4;
      ft.life -= 0.025;
      if (ft.life <= 0) {
        state.floatingTexts.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = ft.life;
      ctx.font = "900 22px 'Noto Sans TC', sans-serif";
      ctx.textAlign = "center";
      ctx.lineWidth = 5;
      ctx.strokeStyle = ft.stroke;
      ctx.strokeText(ft.text, ft.x, ft.y);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    }

    state.rafId = requestAnimationFrame(renderArenaFrame);
  }

  // ==================== 寶可夢隨機配對 ====================
  function pickRandomGym() {
    const gyms = CFG.GYM_BACKGROUNDS || [];
    if (!gyms.length) return;
    let nextIdx = Math.floor(Math.random() * gyms.length);
    if (gyms.length > 1 && nextIdx === state.gymIndex) {
      nextIdx = (nextIdx + 1) % gyms.length;
    }
    state.gymIndex = nextIdx;
    const gym = gyms[nextIdx];
    const arena = $("arenaSection");
    if (arena) {
      arena.style.backgroundImage = `url("${gym.img}")`;
    }
  }

  function pickRandomPokemon(randomFree = false) {
    if (randomFree) {
      const all = [];
      for (const p of CFG.POKEMON_PAIRS) {
        all.push(p.left, p.right);
      }
      const shuffled = shuffle(all);
      state.leftPoke = shuffled[0];
      state.rightPoke = shuffled[1];
      $("matchBadge").textContent = `${state.leftPoke.name} VS ${state.rightPoke.name}`;
    } else {
      let nextIdx = Math.floor(Math.random() * CFG.POKEMON_PAIRS.length);
      if (CFG.POKEMON_PAIRS.length > 1 && nextIdx === state.pairIndex) {
        nextIdx = (nextIdx + 1) % CFG.POKEMON_PAIRS.length;
      }
      state.pairIndex = nextIdx;
      const pair = CFG.POKEMON_PAIRS[nextIdx];
      // 隨機決定左右站位
      if (Math.random() < 0.5) {
        state.leftPoke = pair.left;
        state.rightPoke = pair.right;
      } else {
        state.leftPoke = pair.right;
        state.rightPoke = pair.left;
      }
      $("matchBadge").textContent = `${pair.title}：${state.leftPoke.name} VS ${state.rightPoke.name}`;
    }
    $("spriteLeft").src = state.leftPoke.gif;
    $("spriteLeft").alt = state.leftPoke.name;
    $("nameLeft").textContent = state.leftPoke.name;

    $("spriteRight").src = state.rightPoke.gif;
    $("spriteRight").alt = state.rightPoke.name;
    $("nameRight").textContent = state.rightPoke.name;
  }

  // ==================== 1-36 學號隨機分隊抽籤器（Zero-PII） ====================
  function renderNumberGrid() {
    const grid = $("numGrid");
    grid.innerHTML = "";
    for (let n = 1; n <= 36; n++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "num-cell";
      btn.textContent = String(n).padStart(2, "0");
      if (state.absentSet.has(n)) btn.classList.add("absent");
      else if (state.teamANums.includes(n)) btn.classList.add("team-a-picked");
      else if (state.teamBNums.includes(n)) btn.classList.add("team-b-picked");
      else if (state.playedSet.has(n)) btn.classList.add("played");

      btn.addEventListener("click", () => {
        if (state.absentSet.has(n)) {
          state.absentSet.delete(n);
        } else {
          state.absentSet.add(n);
          state.teamANums = state.teamANums.filter(x => x !== n);
          state.teamBNums = state.teamBNums.filter(x => x !== n);
        }
        renderNumberGrid();
        renderDrawnPreview();
      });
      grid.appendChild(btn);
    }
  }

  function drawRandomTeams() {
    const needed = state.teamSize * 2;
    let eligible = [];
    for (let n = 1; n <= 36; n++) {
      if (state.absentSet.has(n)) continue;
      if (state.noRepeatDraw && state.playedSet.has(n)) continue;
      eligible.push(n);
    }
    // 若剩餘未輪到人數不足，自動先抽完剩餘的，再重置已抽清單補足
    let picked = [];
    if (eligible.length >= needed) {
      picked = shuffle(eligible).slice(0, needed);
    } else {
      picked = shuffle(eligible);
      state.playedSet.clear();
      const rest = [];
      for (let n = 1; n <= 36; n++) {
        if (!state.absentSet.has(n) && !picked.includes(n)) rest.push(n);
      }
      picked = picked.concat(shuffle(rest).slice(0, needed - picked.length));
    }

    state.teamANums = picked.slice(0, state.teamSize).sort((a, b) => a - b);
    state.teamBNums = picked.slice(state.teamSize, needed).sort((a, b) => a - b);
    if (state.noRepeatDraw) {
      picked.forEach(n => state.playedSet.add(n));
    }
    renderNumberGrid();
    renderDrawnPreview();
    renderTeamRosters();
  }

  function renderDrawnPreview() {
    const fmt = (arr) => arr.length ? arr.map(n => `${String(n).padStart(2, "0")}號`).join("、") : "尚未抽籤";
    $("drawnBoxA").innerHTML = `🔵 A 隊（藍方 ${state.teamANums.length} 人）：<br><span style="font-size:20px">${fmt(state.teamANums)}</span>`;
    $("drawnBoxB").innerHTML = `🔴 B 隊（紅方 ${state.teamBNums.length} 人）：<br><span style="font-size:20px">${fmt(state.teamBNums)}</span>`;
  }

  function renderTeamRosters() {
    const render = (elId, arr) => {
      const el = $(elId);
      el.innerHTML = "";
      arr.forEach(n => {
        const span = document.createElement("span");
        span.className = "student-chip";
        span.textContent = `${String(n).padStart(2, "0")}號`;
        el.appendChild(span);
      });
    };
    render("rosterA", state.teamANums);
    render("rosterB", state.teamBNums);
  }

  // ==================== 比賽流程控制 ====================
  function updateScoreHud() {
    $("scoreA").textContent = state.players.A.correct;
    $("scoreB").textContent = state.players.B.correct;
  }

  function updateTimerDisplay() {
    const el = $("timerBox");
    if (state.suddenDeath) {
      el.textContent = "驟死賽";
      el.className = "timer-box urgent";
      return;
    }
    const mm = String(Math.floor(state.timeLeft / 60)).padStart(2, "0");
    const ss = String(state.timeLeft % 60).padStart(2, "0");
    el.textContent = `${mm}:${ss}`;
    el.className = "timer-box" + (state.timeLeft <= 10 && state.running ? " urgent" : "");
  }

  function startMatch() {
    if (state.running) {
      stopMatch();
      return;
    }
    state.modeValue = $("modeSelect").value;
    state.pool = window.WordBankManager.getQuestionPool(state.modeValue);
    if (!state.pool.length) {
      alert("目前選擇的題庫沒有題目，請切換其他周次或字根模式。");
      return;
    }

    // 每局開戰隨機抽出 1 款寶可夢道館場地
    pickRandomGym();

    // 重置比賽狀態
    state.suddenDeath = false;
    state.timeLeft = state.durationSec;
    state.ropeTarget = 0;
    state.ropePos = 0;
    state.ropeVel = 0;
    state.mistakes.clear();
    ["A", "B"].forEach(side => {
      state.players[side] = {
        score: 0, correct: 0, wrong: 0, wrongStreak: 0, combo: 0, maxCombo: 0,
        q: null, input: "", lockedUntil: 0, bag: shuffle(state.pool)
      };
      setFeedback(side, "準備開始！", "");
    });
    updateScoreHud();
    updateTimerDisplay();

    // 3-2-1 倒數開場
    const ov = $("countdownOverlay");
    const numEl = $("countdownNum");
    ov.classList.remove("hidden");
    let count = 3;
    const stepCountdown = () => {
      if (count > 0) {
        numEl.textContent = count;
        numEl.style.animation = "none";
        void numEl.offsetWidth;
        numEl.style.animation = "countPop 0.7s ease-out";
        SoundFX.tick(false);
        count--;
        setTimeout(stepCountdown, 750);
      } else {
        numEl.textContent = "拉！";
        SoundFX.matchStart();
        setTimeout(() => {
          ov.classList.add("hidden");
          beginActiveMatch();
        }, 450);
      }
    };
    stepCountdown();
  }

  function beginActiveMatch() {
    state.running = true;
    SoundFX.syncBgm();
    const btn = $("btnStart");
    btn.textContent = "⏹ 結束本局";
    btn.classList.remove("btn-start");
    btn.classList.add("btn-stop");

    nextQuestion("A");
    nextQuestion("B");
    setFeedback("A", "點擊下方字根鍵作答！", "");
    setFeedback("B", "點擊下方字根鍵作答！", "");

    clearInterval(state.timerInterval);
    state.timerInterval = setInterval(() => {
      if (!state.running || state.suddenDeath) return;
      state.timeLeft--;
      updateTimerDisplay();
      if (state.timeLeft <= 10 && state.timeLeft > 0) {
        SoundFX.tick(true);
        if (state.timeLeft === 10) SoundFX.syncBgm();
      }
      if (state.timeLeft <= 0) {
        if (Math.abs(state.ropeTarget) < 0.01) {
          state.suddenDeath = true;
          SoundFX.syncBgm();
          updateTimerDisplay();
          setFeedback("A", "⚡ 平手！進入黃金一題驟死賽！", "err");
          setFeedback("B", "⚡ 平手！進入黃金一題驟死賽！", "err");
        } else {
          const winner = state.ropeTarget < 0 ? "A" : "B";
          finishMatch(winner, "時間到！繩索偏向優勢方獲勝！");
        }
      }
    }, 1000);
  }

  function stopMatch() {
    state.running = false;
    state.suddenDeath = false;
    clearInterval(state.timerInterval);
    SoundFX.stopBgm();
    const btn = $("btnStart");
    btn.textContent = "▶ 開始拔河";
    btn.classList.remove("btn-stop");
    btn.classList.add("btn-start");
  }

  function finishMatch(winnerSide, reasonText) {
    stopMatch();
    SoundFX.win();

    const winPoke = winnerSide === "A" ? state.leftPoke : state.rightPoke;
    const winNums = winnerSide === "A" ? state.teamANums : state.teamBNums;
    const teamLabel = winnerSide === "A" ? "🔵 A 隊（藍方）獲勝！" : "🔴 B 隊（紅方）獲勝！";

    $("winPokeImg").src = winPoke.gif;
    $("winTitle").textContent = teamLabel;
    $("winSub").textContent = `${reasonText}｜代表寶可夢：${winPoke.name}｜出賽學號：${winNums.map(n => String(n).padStart(2, "0") + "號").join("、")}`;

    const pA = state.players.A;
    const pB = state.players.B;
    const acc = (p) => (p.correct + p.wrong) > 0 ? Math.round((p.correct / (p.correct + p.wrong)) * 100) : 0;

    $("statCardA").innerHTML = `
      <div style="font-size:18px;color:#1D4ED8;margin-bottom:4px;">🔵 A 隊（${state.leftPoke.name}）</div>
      <div>答對題數：<b>${pA.correct}</b> 題｜答錯：${pA.wrong} 次</div>
      <div>正確率：<b>${acc(pA)}%</b>｜最高連擊：<b>${pA.maxCombo}</b></div>
    `;
    $("statCardB").innerHTML = `
      <div style="font-size:18px;color:#B91C1C;margin-bottom:4px;">🔴 B 隊（${state.rightPoke.name}）</div>
      <div>答對題數：<b>${pB.correct}</b> 題｜答錯：${pB.wrong} 次</div>
      <div>正確率：<b>${acc(pB)}%</b>｜最高連擊：<b>${pB.maxCombo}</b></div>
    `;

    // 賽後錯題回顧
    const mWrap = $("mistakeList");
    mWrap.innerHTML = "";
    const sortedMistakes = Array.from(state.mistakes.values()).sort((a, b) => b.count - a.count);
    if (sortedMistakes.length === 0) {
      mWrap.innerHTML = `<div style="color:#16A34A;font-weight:900;">🎉 太厲害了！本局雙方零錯題！</div>`;
    } else {
      sortedMistakes.slice(0, 14).forEach(m => {
        const pill = document.createElement("div");
        pill.className = "mistake-pill";
        const visual = m.kind === "aux"
          ? `<span style="width:28px;height:28px;display:inline-flex;align-items:center;justify-content:center;">${m.svg}</span>`
          : `<span class="m-char">${m.char}</span>`;
        pill.innerHTML = `${visual}<span class="m-code">${m.radicals} (${m.code})</span><span style="font-size:12px;color:#64748B;">×${m.count}</span>`;
        mWrap.appendChild(pill);
      });
    }

    $("resultModal").classList.remove("hidden");
  }

  // ==================== 下拉選單與事件初始化 ====================
  function populateModeSelect() {
    const sel = $("modeSelect");
    const prev = sel.value;
    const opts = window.WordBankManager.getSortedOptions();
    sel.innerHTML = "";
    opts.forEach(o => {
      const opt = document.createElement("option");
      opt.value = o.value;
      opt.textContent = o.label;
      sel.appendChild(opt);
    });
    if (prev && opts.some(o => o.value === prev)) {
      sel.value = prev;
    } else {
      // 預設停在最新一周功課1，方便課堂直接使用，老師也可切回輔助字型
      const firstHw = opts.find(o => o.type === "hw");
      sel.value = firstHw ? firstHw.value : "AUX_ALL";
    }
    state.modeValue = sel.value;
  }

  async function init() {
    buildKeyboard("A");
    buildKeyboard("B");
    pickRandomGym();
    pickRandomPokemon(false);
    drawRandomTeams();
    populateModeSelect();
    updateTimerDisplay();
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // 背景靜默同步雲端 GAS 字庫
    await window.WordBankManager.syncCloud();
    populateModeSelect();

    // 綁定控制按鈕
    $("btnStart").addEventListener("click", startMatch);
    $("btnSwapPoke").addEventListener("click", () => pickRandomPokemon(false));
    $("btnSound").addEventListener("click", () => {
      const on = SoundFX.toggle();
      $("btnSound").textContent = on ? "🔊 音效" : "🔇 靜音";
    });
    $("btnFullscreen").addEventListener("click", () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    });

    // 退格清除鍵
    ["A", "B"].forEach(side => {
      $(side === "A" ? "btnClearA" : "btnClearB").addEventListener("pointerdown", (e) => {
        e.preventDefault();
        if (!state.running) return;
        state.players[side].input = "";
        renderPlayerPrompt(side);
      });
    });

    // 抽籤與設定彈窗
    $("btnOpenSetup").addEventListener("click", () => {
      renderNumberGrid();
      renderDrawnPreview();
      $("setupModal").classList.remove("hidden");
    });
    $("btnCloseSetup").addEventListener("click", () => $("setupModal").classList.add("hidden"));
    $("btnDrawNow").addEventListener("click", drawRandomTeams);
    $("btnResetPlayed").addEventListener("click", () => {
      state.playedSet.clear();
      renderNumberGrid();
    });
    $("teamSizeSelect").addEventListener("change", (e) => {
      state.teamSize = parseInt(e.target.value, 10) || 2;
      drawRandomTeams();
    });
    $("durationSelect").addEventListener("change", (e) => {
      state.durationSec = parseInt(e.target.value, 10) || 60;
      if (!state.running) {
        state.timeLeft = state.durationSec;
        updateTimerDisplay();
      }
    });
    $("winStepsSelect").addEventListener("change", (e) => {
      state.winSteps = parseInt(e.target.value, 10) || 7;
    });
    $("chkNoRepeat").addEventListener("change", (e) => {
      state.noRepeatDraw = e.target.checked;
    });
    $("btnSetupStart").addEventListener("click", () => {
      $("setupModal").classList.add("hidden");
      if (!state.running) startMatch();
    });

    // 結算彈窗按鈕
    $("btnCloseResult").addEventListener("click", () => $("resultModal").classList.add("hidden"));
    $("btnNextRound").addEventListener("click", () => {
      $("resultModal").classList.add("hidden");
      pickRandomPokemon(false);
      drawRandomTeams();
      startMatch();
    });
    $("btnRematch").addEventListener("click", () => {
      $("resultModal").classList.add("hidden");
      startMatch();
    });

    // 啟動 60fps 拔河動畫主迴圈
    state.rafId = requestAnimationFrame(renderArenaFrame);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
