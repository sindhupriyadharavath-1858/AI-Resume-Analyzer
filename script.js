let selectedFile = null;
let analyzedFileName = 'Resume';

/* ── File input via click ── */
function handleFileInput(e) {
  const f = e.target.files[0];
  if (f) setFile(f);
}

/* ── Drag and drop handlers ── */
function handleDragOver(e) {
  e.preventDefault();
  document.getElementById('uploadZone').classList.add('drag-over');
}

function handleDragLeave() {
  document.getElementById('uploadZone').classList.remove('drag-over');
}

function handleDrop(e) {
  e.preventDefault();
  document.getElementById('uploadZone').classList.remove('drag-over');
  const f = e.dataTransfer.files[0];
  if (f) setFile(f);
}

/* ── Set and validate file ── */
function setFile(f) {
  const ext = f.name.split('.').pop().toLowerCase();
  if (ext !== 'pdf' && ext !== 'docx') {
    alert('Please upload a PDF or DOCX file.');
    return;
  }
  selectedFile = f;

  document.getElementById('uploadDefault').style.display  = 'none';
  document.getElementById('uploadSelected').style.display = 'flex';
  analyzedFileName = f.name.replace(/\.[^.]+$/, '');
  document.getElementById('fileName').textContent = f.name;
  document.getElementById('fileSize').textContent = (f.size / 1024).toFixed(1) + ' KB · Click to change';

  const btn = document.getElementById('analyzeBtn');
  btn.textContent = 'Analyze Resume';
  btn.disabled    = false;
}

/* ── Analyze button handler ── */
function handleAnalyze() {
  if (!selectedFile) {
    document.getElementById('fileInput').click();
    return;
  }

  const btn  = document.getElementById('analyzeBtn');
  const wrap = document.getElementById('progressWrap');
  const fill = document.getElementById('progressFill');
  const pct  = document.getElementById('progressPct');

  btn.disabled    = true;
  btn.textContent = 'Analyzing…';
  wrap.style.display = 'block';

  let p = 0;
  const interval = setInterval(() => {
    p = Math.min(p + 4, 100);
    fill.style.width  = p + '%';
    pct.textContent   = p + '%';
    if (p >= 100) {
      clearInterval(interval);
      setTimeout(showResults, 200);
    }
  }, 60);
}

/* ── Reveal results after analysis ── */
function showResults() {
  /* Hide progress bar and CTA */
  document.getElementById('progressWrap').style.display = 'none';
  document.getElementById('ctaHolder').style.display    = 'none';

  /* Re-enable button */
  const btn = document.getElementById('analyzeBtn');
  btn.disabled    = false;
  btn.textContent = 'Re-Analyze Resume';

  /* Show results section */
  document.getElementById('results').classList.add('show');

  /* Animate circle score */
  const circ        = document.getElementById('scoreCircle');
  const circumference = 283;
  const score         = 74;
  const offset        = circumference - (score / 100) * circumference;

  circ.style.strokeDashoffset = String(circumference);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      circ.style.transition       = 'stroke-dashoffset 1.4s cubic-bezier(.4,0,.2,1)';
      circ.style.strokeDashoffset = String(offset);
    });
  });

  /* Animate progress bars */
  setTimeout(() => {
    document.querySelectorAll('.bar-fill').forEach(el => {
      el.style.width = el.dataset.width + '%';
    });
  }, 300);

  /* Update export bar filename */
  const exportName = document.getElementById('exportFileName');
  if (exportName) exportName.textContent = analyzedFileName || 'Resume';

  /* Smooth scroll to results */
  setTimeout(() => {
    document.getElementById('results').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);
}

/* ── Export PDF ── */
function exportPDF() {
  const date     = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const fileName = analyzedFileName || 'Resume';

  document.getElementById('printFileName').textContent = fileName;
  document.getElementById('printDate').textContent     = 'Generated on ' + date;

  const prevTitle   = document.title;
  document.title    = 'Resume Analysis Report — ' + fileName;

  window.print();

  document.title = prevTitle;
}
