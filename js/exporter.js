import { CANVAS_WIDTH, CANVAS_HEIGHT } from "./presets.js";

/**
 * Generates and downloads a transparent 1080x1920 PNG safe-zone overlay guide
 * ready to import into Adobe Premiere Pro, After Effects, DaVinci Resolve, or CapCut.
 *
 * @param {object} preset - Active platform preset from PLATFORM_PRESETS
 */
export function exportSafeZonePNG(preset) {
  const canvas = document.createElement("canvas");
  canvas.width = CANVAS_WIDTH;
  canvas.height = CANVAS_HEIGHT;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const safeX = preset.left;
  const safeY = preset.top;
  const safeW = CANVAS_WIDTH - preset.left - preset.right;
  const safeH = CANVAS_HEIGHT - preset.top - preset.bottom;

  // Transparent background by default; draw danger zones in translucent crimson
  ctx.fillStyle = "rgba(239, 68, 68, 0.30)";
  ctx.fillRect(0, 0, CANVAS_WIDTH, preset.top);
  ctx.fillRect(0, CANVAS_HEIGHT - preset.bottom, CANVAS_WIDTH, preset.bottom);
  ctx.fillRect(0, preset.top, preset.left, safeH);
  ctx.fillRect(CANVAS_WIDTH - preset.right, preset.top, preset.right, safeH);

  // Subtle Rule-of-Thirds lines inside full canvas
  ctx.strokeStyle = "rgba(255, 255, 255, 0.18)";
  ctx.lineWidth = 2;
  [1 / 3, 2 / 3].forEach((ratio) => {
    ctx.beginPath();
    ctx.moveTo(CANVAS_WIDTH * ratio, 0);
    ctx.lineTo(CANVAS_WIDTH * ratio, CANVAS_HEIGHT);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, CANVAS_HEIGHT * ratio);
    ctx.lineTo(CANVAS_WIDTH, CANVAS_HEIGHT * ratio);
    ctx.stroke();
  });

  // Dashed green safe-area border
  ctx.save();
  ctx.strokeStyle = "#10b981";
  ctx.lineWidth = 4;
  ctx.setLineDash([18, 12]);
  ctx.strokeRect(safeX, safeY, safeW, safeH);
  ctx.restore();

  // Typography annotations
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // Top label
  ctx.fillStyle = "#ffffff";
  ctx.font = "600 28px Inter, system-ui, sans-serif";
  ctx.fillText(
    `${preset.name.toUpperCase()} — TOP UI ZONE (${preset.top}px)`,
    CANVAS_WIDTH / 2,
    preset.top / 2
  );

  // Bottom label
  ctx.fillText(
    `BOTTOM CAPTION & NAV ZONE (${preset.bottom}px)`,
    CANVAS_WIDTH / 2,
    CANVAS_HEIGHT - preset.bottom / 2
  );

  // Safe area dimensions badge at top-left of safe box
  ctx.fillStyle = "#10b981";
  ctx.font = "600 26px monospace";
  ctx.textAlign = "left";
  ctx.fillText(
    `SAFE AREA: ${safeW} × ${safeH} px`,
    safeX + 24,
    safeY + 42
  );

  // Right rail label (rotated)
  ctx.save();
  ctx.translate(CANVAS_WIDTH - preset.right / 2, safeY + safeH / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = "#ffffff";
  ctx.font = "600 26px Inter, system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`RIGHT UI RAIL (${preset.right}px)`, 0, 0);
  ctx.restore();

  // Trigger download
  const link = document.createElement("a");
  link.download = `safeframe-${preset.id}-1080x1920.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}
