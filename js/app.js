import { CANVAS_WIDTH, CANVAS_HEIGHT, PLATFORM_PRESETS } from "./presets.js";
import { exportSafeZonePNG } from "./exporter.js";

const state = {
  platform: "reels",
  showUI: true,
  showZones: true,
  showGrid: false,
  opacity: 0.85,
  handle: "@yourbrand",
  caption: "Watch how your opening hook sits right inside the safe zone before exporting. #editing #reels",
  mediaType: "demo",
  objectUrl: null,
  loopHook: false,
  playbackRate: 1.0
};

const els = {
  dropzone: document.getElementById("dropzone"),
  fileInput: document.getElementById("file-input"),
  fileName: document.getElementById("file-name"),
  btnResetDemo: document.getElementById("btn-reset-demo"),
  btnExportPng: document.getElementById("btn-export-png"),
  platformBtns: document.querySelectorAll(".segment-btn"),
  specSafeDims: document.getElementById("spec-safe-dims"),
  specTB: document.getElementById("spec-tb"),
  specLR: document.getElementById("spec-lr"),
  toggleUI: document.getElementById("toggle-ui"),
  toggleZones: document.getElementById("toggle-zones"),
  toggleGrid: document.getElementById("toggle-grid"),
  opacitySlider: document.getElementById("opacity-slider"),
  opacityValue: document.getElementById("opacity-value"),
  inputHandle: document.getElementById("input-handle"),
  inputCaption: document.getElementById("input-caption"),
  demoStage: document.getElementById("demo-stage"),
  video: document.getElementById("preview-video"),
  image: document.getElementById("preview-image"),
  gridOverlay: document.getElementById("grid-overlay"),
  safeZoneOverlay: document.getElementById("safe-zone-overlay"),
  zoneTop: document.getElementById("zone-top"),
  zoneBottom: document.getElementById("zone-bottom"),
  zoneLeft: document.getElementById("zone-left"),
  zoneRight: document.getElementById("zone-right"),
  safeBox: document.getElementById("safe-box"),
  platformUIOverlay: document.getElementById("platform-ui-overlay"),
  playerBar: document.getElementById("player-bar"),
  btnPlay: document.getElementById("btn-play"),
  iconPlay: document.getElementById("icon-play"),
  iconPause: document.getElementById("icon-pause"),
  btnRestart: document.getElementById("btn-restart"),
  btnHookLoop: document.getElementById("btn-hook-loop"),
  btnSpeed: document.getElementById("btn-speed"),
  btnMute: document.getElementById("btn-mute"),
  iconVol: document.getElementById("icon-vol"),
  iconMuted: document.getElementById("icon-muted"),
  timecode: document.getElementById("timecode"),
  scrubber: document.getElementById("scrubber"),
  hookRegion: document.getElementById("hook-region")
};

function escapeHTML(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "00:00.0";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  const tenths = Math.floor((seconds % 1) * 10);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}.${tenths}`;
}

function renderSafeZones() {
  const preset = PLATFORM_PRESETS[state.platform];
  const topPct = (preset.top / CANVAS_HEIGHT) * 100;
  const bottomPct = (preset.bottom / CANVAS_HEIGHT) * 100;
  const leftPct = (preset.left / CANVAS_WIDTH) * 100;
  const rightPct = (preset.right / CANVAS_WIDTH) * 100;

  els.zoneTop.style.height = `${topPct}%`;
  els.zoneTop.querySelector(".zone-tag").textContent = `TOP ${preset.top}px`;

  els.zoneBottom.style.height = `${bottomPct}%`;
  els.zoneBottom.querySelector(".zone-tag").textContent = `BOTTOM ${preset.bottom}px`;

  els.zoneLeft.style.top = `${topPct}%`;
  els.zoneLeft.style.bottom = `${bottomPct}%`;
  els.zoneLeft.style.width = `${leftPct}%`;

  els.zoneRight.style.top = `${topPct}%`;
  els.zoneRight.style.bottom = `${bottomPct}%`;
  els.zoneRight.style.width = `${rightPct}%`;
  els.zoneRight.querySelector(".zone-tag").textContent = `RIGHT ${preset.right}px`;

  els.safeBox.style.top = `${topPct}%`;
  els.safeBox.style.bottom = `${bottomPct}%`;
  els.safeBox.style.left = `${leftPct}%`;
  els.safeBox.style.right = `${rightPct}%`;

  const safeW = CANVAS_WIDTH - preset.left - preset.right;
  const safeH = CANVAS_HEIGHT - preset.top - preset.bottom;
  els.specSafeDims.textContent = `${safeW} × ${safeH} px`;
  els.specTB.textContent = `${preset.top}px / ${preset.bottom}px`;
  els.specLR.textContent = `${preset.left}px / ${preset.right}px`;

  els.safeZoneOverlay.style.opacity = String(state.opacity);
  els.safeZoneOverlay.classList.toggle("hidden", !state.showZones);
}

function renderPlatformUI() {
  els.platformUIOverlay.classList.toggle("hidden", !state.showUI || state.platform === "universal");
  if (!state.showUI || state.platform === "universal") return;

  const handle = escapeHTML(state.handle || "@creator");
  const caption = escapeHTML(state.caption || "");

  const topBarMap = {
    reels: `<span>Reels</span><span>◎</span>`,
    tiktok: `<div class="ui-tabs"><span class="dim">Following</span><span>For You</span></div>`,
    shorts: `<span>Shorts</span><span>⋮</span>`
  };

  const actionLabels = {
    reels: ["12.4K", "418", "2.1K"],
    tiktok: ["48.2K", "1,204", "6,890"],
    shorts: ["19K", "342", "Share"]
  };

  const [likes, comments, shares] = actionLabels[state.platform];

  els.platformUIOverlay.innerHTML = `
    <div class="ui-top-bar">${topBarMap[state.platform]}</div>

    <div class="ui-right-rail">
      <div class="ui-avatar"></div>
      <div class="ui-action">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
        <span>${likes}</span>
      </div>
      <div class="ui-action">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
        <span>${comments}</span>
      </div>
      <div class="ui-action">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
        <span>${shares}</span>
      </div>
    </div>

    <div class="ui-bottom-meta">
      <div class="ui-user-row">
        <span>${handle}</span>
        <span class="ui-follow-pill">${state.platform === "shorts" ? "Subscribe" : "Follow"}</span>
      </div>
      <p class="ui-caption">${caption}</p>
      <div class="ui-audio">♪ Original Audio — ${handle}</div>
    </div>
  `;
}

function loadMediaFile(file) {
  if (!file) return;

  if (state.objectUrl) {
    URL.revokeObjectURL(state.objectUrl);
  }

  const url = URL.createObjectURL(file);
  state.objectUrl = url;
  els.fileName.textContent = file.name;

  if (file.type.startsWith("video/")) {
    state.mediaType = "video";
    els.demoStage.classList.add("hidden");
    els.image.classList.add("hidden");
    els.video.classList.remove("hidden");
    els.video.src = url;
    els.video.playbackRate = state.playbackRate;
    els.playerBar.classList.remove("disabled");
    els.video.play().catch(() => {});
  } else if (file.type.startsWith("image/")) {
    state.mediaType = "image";
    els.video.pause();
    els.video.removeAttribute("src");
    els.video.classList.add("hidden");
    els.demoStage.classList.add("hidden");
    els.image.classList.remove("hidden");
    els.image.src = url;
    els.playerBar.classList.add("disabled");
  }
}

function resetToDemo() {
  if (state.objectUrl) {
    URL.revokeObjectURL(state.objectUrl);
    state.objectUrl = null;
  }
  state.mediaType = "demo";
  els.video.pause();
  els.video.removeAttribute("src");
  els.video.classList.add("hidden");
  els.image.classList.add("hidden");
  els.demoStage.classList.remove("hidden");
  els.playerBar.classList.add("disabled");
  els.fileName.textContent = "Demo Preview Active";
  els.timecode.textContent = "00:00.0 / 00:00.0";
  els.scrubber.value = "0";
  els.hookRegion.style.width = "0%";
}

function syncPlayIcons() {
  const isPaused = els.video.paused;
  els.iconPlay.classList.toggle("hidden", !isPaused);
  els.iconPause.classList.toggle("hidden", isPaused);
}

els.platformBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    els.platformBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.platform = btn.dataset.platform;
    renderSafeZones();
    renderPlatformUI();
  });
});

els.toggleUI.addEventListener("change", (e) => {
  state.showUI = e.target.checked;
  renderPlatformUI();
});

els.toggleZones.addEventListener("change", (e) => {
  state.showZones = e.target.checked;
  renderSafeZones();
});

els.toggleGrid.addEventListener("change", (e) => {
  state.showGrid = e.target.checked;
  els.gridOverlay.classList.toggle("hidden", !state.showGrid);
});

els.opacitySlider.addEventListener("input", (e) => {
  const val = Number(e.target.value);
  state.opacity = val / 100;
  els.opacityValue.textContent = `${val}%`;
  els.safeZoneOverlay.style.opacity = String(state.opacity);
});

els.inputHandle.addEventListener("input", (e) => {
  state.handle = e.target.value;
  renderPlatformUI();
});

els.inputCaption.addEventListener("input", (e) => {
  state.caption = e.target.value;
  renderPlatformUI();
});

els.dropzone.addEventListener("click", () => els.fileInput.click());
els.dropzone.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    els.fileInput.click();
  }
});

els.fileInput.addEventListener("change", (e) => {
  if (e.target.files?.[0]) {
    loadMediaFile(e.target.files[0]);
  }
});

["dragenter", "dragover"].forEach((evt) => {
  els.dropzone.addEventListener(evt, (e) => {
    e.preventDefault();
    els.dropzone.classList.add("drag-over");
  });
});

["dragleave", "drop"].forEach((evt) => {
  els.dropzone.addEventListener(evt, (e) => {
    e.preventDefault();
    els.dropzone.classList.remove("drag-over");
  });
});

els.dropzone.addEventListener("drop", (e) => {
  const file = e.dataTransfer?.files?.[0];
  if (file) loadMediaFile(file);
});

els.btnResetDemo.addEventListener("click", resetToDemo);

els.btnExportPng.addEventListener("click", () => {
  exportSafeZonePNG(PLATFORM_PRESETS[state.platform]);
});

els.video.addEventListener("loadedmetadata", () => {
  const duration = els.video.duration || 0;
  els.scrubber.max = String(duration);
  const hookPct = duration > 0 ? Math.min(100, (3 / duration) * 100) : 0;
  els.hookRegion.style.width = `${hookPct}%`;
  els.timecode.textContent = `00:00.0 / ${formatTime(duration)}`;
});

els.video.addEventListener("timeupdate", () => {
  if (state.loopHook && els.video.currentTime >= 3.0) {
    els.video.currentTime = 0;
  }
  els.scrubber.value = String(els.video.currentTime);
  els.timecode.textContent = `${formatTime(els.video.currentTime)} / ${formatTime(els.video.duration)}`;
});

els.video.addEventListener("play", syncPlayIcons);
els.video.addEventListener("pause", syncPlayIcons);

els.btnPlay.addEventListener("click", () => {
  if (els.video.paused) els.video.play();
  else els.video.pause();
});

els.btnRestart.addEventListener("click", () => {
  els.video.currentTime = 0;
  els.video.play();
});

els.btnHookLoop.addEventListener("click", () => {
  state.loopHook = !state.loopHook;
  els.btnHookLoop.classList.toggle("active", state.loopHook);
  if (state.loopHook) {
    els.video.currentTime = 0;
    els.video.play();
  }
});

els.btnSpeed.addEventListener("click", () => {
  state.playbackRate = state.playbackRate === 1.0 ? 0.5 : 1.0;
  els.video.playbackRate = state.playbackRate;
  els.btnSpeed.textContent = `${state.playbackRate.toFixed(1)}x`;
});

els.btnMute.addEventListener("click", () => {
  els.video.muted = !els.video.muted;
  els.iconVol.classList.toggle("hidden", els.video.muted);
  els.iconMuted.classList.toggle("hidden", !els.video.muted);
});

els.scrubber.addEventListener("input", (e) => {
  els.video.currentTime = Number(e.target.value);
});

document.addEventListener("keydown", (e) => {
  const tag = document.activeElement?.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA") return;

  if (e.code === "Space" && state.mediaType === "video") {
    e.preventDefault();
    els.btnPlay.click();
  } else if (e.key.toLowerCase() === "r" && state.mediaType === "video") {
    els.btnRestart.click();
  } else if (e.key.toLowerCase() === "g") {
    els.toggleZones.checked = !els.toggleZones.checked;
    els.toggleZones.dispatchEvent(new Event("change"));
  } else if (e.key.toLowerCase() === "u") {
    els.toggleUI.checked = !els.toggleUI.checked;
    els.toggleUI.dispatchEvent(new Event("change"));
  }
});

renderSafeZones();
renderPlatformUI();
