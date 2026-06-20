const rowsEl = document.querySelector("#candidateRows");
const candidateCountEl = document.querySelector("#candidateCount");
const strandFilter = document.querySelector("#strandFilter");
const gcFilter = document.querySelector("#gcFilter");

const selected = {
  id: document.querySelector("#selectedId"),
  guide: document.querySelector("#selectedGuide"),
  pam: document.querySelector("#selectedPam"),
  strand: document.querySelector("#selectedStrand"),
  location: document.querySelector("#selectedLocation"),
  gc: document.querySelector("#selectedGc"),
};

let candidates = [];
let activeId = null;

function parseCsv(text) {
  const lines = text.trim().split(/\r?\n/);
  const headers = lines.shift().split(",");
  return lines.map((line) => {
    const values = line.split(",");
    return Object.fromEntries(headers.map((header, index) => [header, values[index] ?? ""]));
  });
}

function passesFilters(row) {
  const gc = Number(row.gc_percent);
  const strandOk = strandFilter.value === "all" || row.strand === strandFilter.value;
  const gcOk =
    gcFilter.value === "all" ||
    (gcFilter.value === "balanced" && gc >= 40 && gc <= 60) ||
    (gcFilter.value === "strict" && gc >= 45 && gc <= 55);
  return strandOk && gcOk;
}

function formatPosition(row) {
  return `${row.start_1based}-${row.end_1based}`;
}

function renderRows() {
  const filtered = candidates.filter(passesFilters);
  rowsEl.innerHTML = "";

  filtered.forEach((row) => {
    const tr = document.createElement("tr");
    tr.className = row.candidate_id === activeId ? "active" : "";
    tr.innerHTML = `
      <td>${row.rank_by_gc_balance}</td>
      <td class="mono">${row.guide_20nt}</td>
      <td class="mono">${row.pam}</td>
      <td>${row.strand}</td>
      <td>${formatPosition(row)}</td>
      <td>${row.gc_percent}%</td>
    `;
    tr.addEventListener("click", () => {
      setSelected(row);
      renderRows();
    });
    rowsEl.appendChild(tr);
  });

  if (!filtered.some((row) => row.candidate_id === activeId) && filtered[0]) {
    setSelected(filtered[0], false);
    renderRows();
  }
}

function setSelected(row, redrawCanvas = true) {
  activeId = row.candidate_id;
  selected.id.textContent = row.candidate_id;
  selected.guide.textContent = row.guide_20nt;
  selected.pam.textContent = row.pam;
  selected.strand.textContent = row.strand === "+" ? "plus" : "minus";
  selected.location.textContent = formatPosition(row);
  selected.gc.textContent = `${row.gc_percent}%`;
  if (redrawCanvas) drawSequence(row);
}

function drawSequence(activeRow) {
  const canvas = document.querySelector("#sequenceCanvas");
  const ctx = canvas.getContext("2d");
  const { width, height } = canvas;
  ctx.clearRect(0, 0, width, height);

  ctx.fillStyle = "#0d1317";
  ctx.fillRect(0, 0, width, height);

  const baseY = height * 0.62;
  const startX = 80;
  const endX = width - 80;
  const length = 628;
  const scale = (endX - startX) / length;

  ctx.strokeStyle = "rgba(238, 246, 246, 0.22)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(startX, baseY);
  ctx.lineTo(endX, baseY);
  ctx.stroke();

  const colors = ["#3ee7c1", "#89a8ff", "#ffd166", "#ff6b6b"];
  candidates.slice(0, 42).forEach((row, index) => {
    const x = startX + Number(row.start_1based) * scale;
    const h = 18 + (index % 5) * 8;
    ctx.strokeStyle = colors[index % colors.length];
    ctx.globalAlpha = 0.38;
    ctx.beginPath();
    ctx.moveTo(x, baseY - h);
    ctx.lineTo(x, baseY + h);
    ctx.stroke();
  });
  ctx.globalAlpha = 1;

  if (activeRow) {
    const x1 = startX + Number(activeRow.start_1based) * scale;
    const x2 = startX + Number(activeRow.end_1based) * scale;
    ctx.fillStyle = "rgba(62, 231, 193, 0.2)";
    ctx.strokeStyle = "#3ee7c1";
    ctx.lineWidth = 2;
    ctx.fillRect(x1, baseY - 48, Math.max(14, x2 - x1), 96);
    ctx.strokeRect(x1, baseY - 48, Math.max(14, x2 - x1), 96);

    ctx.fillStyle = "#eef6f6";
    ctx.font = "15px Cascadia Mono, Consolas, monospace";
    ctx.fillText(activeRow.guide_20nt, Math.min(x1, width - 315), baseY - 66);
  }

  ctx.fillStyle = "rgba(199, 213, 215, 0.78)";
  ctx.font = "13px Inter, system-ui, sans-serif";
  ctx.fillText("1", startX - 4, baseY + 34);
  ctx.fillText("628", endX - 24, baseY + 34);
}

async function init() {
  const response = await fetch("../outputs/grna_candidates_local_scan.csv");
  const csv = await response.text();
  candidates = parseCsv(csv);
  candidateCountEl.textContent = candidates.length;

  strandFilter.addEventListener("change", renderRows);
  gcFilter.addEventListener("change", renderRows);
  setSelected(candidates[0]);
  renderRows();

  window.addEventListener("resize", () => drawSequence(candidates.find((row) => row.candidate_id === activeId)));
}

init().catch((error) => {
  rowsEl.innerHTML = `<tr><td colspan="6">Could not load candidate data: ${error.message}</td></tr>`;
});
