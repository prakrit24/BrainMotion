  // ── Auth mode toggle ──
  let authMode = 'login';
  function switchAuth(mode) {
    authMode = mode;
    document.getElementById('login-error').style.display = 'none';
    document.getElementById('login-success').style.display = 'none';
    if (mode === 'login') {
      document.getElementById('tab-login').classList.add('active');
      document.getElementById('tab-signup').classList.remove('active');
      document.getElementById('login-heading').textContent = 'Welcome back';
      document.getElementById('login-sub').textContent = 'Sign in to continue your progress.';
      document.getElementById('auth-btn').textContent = 'Sign In';
      document.getElementById('signup-name-wrap').style.display = 'none';
      document.getElementById('signup-confirm-wrap').style.display = 'none';
      document.getElementById('forgot-wrap').style.display = 'flex';
      document.getElementById('auth-footer').innerHTML = "Don't have an account? <a href='#' style='color:var(--accent);text-decoration:none' onclick='switchAuth(\"signup\");return false'>Create one free</a>";
    } else {
      document.getElementById('tab-signup').classList.add('active');
      document.getElementById('tab-login').classList.remove('active');
      document.getElementById('login-heading').textContent = 'Create account';
      document.getElementById('login-sub').textContent = 'Start tracking your health and studies today.';
      document.getElementById('auth-btn').textContent = 'Create Account';
      document.getElementById('signup-name-wrap').style.display = 'block';
      document.getElementById('signup-confirm-wrap').style.display = 'block';
      document.getElementById('forgot-wrap').style.display = 'none';
      document.getElementById('auth-footer').innerHTML = "Already have an account? <a href='#' style='color:var(--accent);text-decoration:none' onclick='switchAuth(\"login\");return false'>Sign in</a>";
    }
  }

  function doAuth() {
    const email = document.getElementById('inp-email').value.trim();
    const password = document.getElementById('inp-password').value;
    const errEl = document.getElementById('login-error');
    const sucEl = document.getElementById('login-success');
    errEl.style.display = 'none';
    sucEl.style.display = 'none';

    if (!email || !password) { errEl.textContent = 'Please fill in all fields.'; errEl.style.display = 'block'; return; }
    if (!email.includes('@')) { errEl.textContent = 'Please enter a valid email address.'; errEl.style.display = 'block'; return; }
    if (password.length < 6) { errEl.textContent = 'Password must be at least 6 characters.'; errEl.style.display = 'block'; return; }

    if (authMode === 'signup') {
      const name = document.getElementById('inp-name').value.trim();
      const confirm = document.getElementById('inp-confirm').value;
      if (!name) { errEl.textContent = 'Please enter your full name.'; errEl.style.display = 'block'; return; }
      if (password !== confirm) { errEl.textContent = 'Passwords do not match.'; errEl.style.display = 'block'; return; }
      sucEl.style.display = 'block';
      setTimeout(() => launchApp(name, email), 1200);
    } else {
      launchApp('Prakrit Pushkar', email);
    }
  }

  function googleLogin() {
    launchApp('Prakirt Pushkar', 'prakritpushkar15@gmail.com');
  }

  function launchApp(name, email) {
    const initials = name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0,2);
    document.getElementById('header-avatar').textContent = initials;
    document.getElementById('header-name').textContent = name;
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('app-screen').style.display = 'block';
  }

  function logout() {
    document.getElementById('app-screen').style.display = 'none';
    document.getElementById('login-screen').style.display = 'flex';
    document.getElementById('inp-email').value = '';
    document.getElementById('inp-password').value = '';
    document.getElementById('login-error').style.display = 'none';
    document.getElementById('login-success').style.display = 'none';
    switchAuth('login');
  }

  // ── Date ──
  const today = new Date();
  document.getElementById('today-date').textContent = today.toLocaleDateString('en-IN', {weekday:'long',day:'numeric',month:'long'});

  // ── Pre-fill today in journal ──
  document.getElementById('journal-date').valueAsDate = today;

  // ── Tab navigation ──
  function showPage(id, btn) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.getElementById('page-' + id).classList.add('active');
    btn.classList.add('active');
  }

  // ── Habit toggle ──
  function toggleHabit(el) {
    el.classList.toggle('done');
  }

  // ── Sleep calc ──
  function calcSleep() {
    const bed = document.getElementById('bedtime').value;
    const wake = document.getElementById('waketime').value;
    if (!bed || !wake) return;
    let [bh, bm] = bed.split(':').map(Number);
    let [wh, wm] = wake.split(':').map(Number);
    let mins = (wh * 60 + wm) - (bh * 60 + bm);
    if (mins < 0) mins += 24 * 60;
    const hrs = (mins / 60).toFixed(1);
    document.getElementById('sleep-hours').textContent = hrs;
    document.getElementById('ov-sleep').innerHTML = hrs + '<span style="font-size:1rem">h</span>';
  }

  // ── Water cups ──
  const waterWrap = document.getElementById('water-cups');
  for (let i = 0; i < 8; i++) {
    const cup = document.createElement('div');
    cup.className = 'cup';
    cup.innerHTML = '<div class="cup-fill"></div>';
    cup.onclick = function() {
      this.classList.toggle('filled');
      updateWaterCount();
    };
    waterWrap.appendChild(cup);
  }

  function updateWaterCount() {
    const filled = document.querySelectorAll('.cup.filled').length;
    document.getElementById('water-count').textContent = filled;
    document.getElementById('ov-water').innerHTML = filled + '<span style="font-size:1rem"> cups</span>';
  }

  // ── Mood ──
  function selectMood(el) {
    document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('selected'));
    el.classList.add('selected');
  }

  // ── Activity ──
  const activityLog = [];
  function logActivity() {
    const type = document.getElementById('activity-type').value;
    const mins = document.getElementById('activity-min').value;
    if (!mins) return;
    activityLog.push({ type, mins });
    const total = activityLog.reduce((s, a) => s + parseInt(a.mins), 0);
    document.getElementById('activity-log').innerHTML = activityLog.map(a => `<span class="badge badge-green" style="margin-right:6px">${a.type} – ${a.mins} min</span>`).join('');
    document.getElementById('ov-exercise').innerHTML = total + '<span style="font-size:1rem">min</span>';
  }

  // ── Meals ──
  const meals = [];
  function logMeal() {
    const meal = document.getElementById('meal-type').value;
    const food = document.getElementById('food-item').value;
    const cal = document.getElementById('food-cal').value;
    if (!food) return;
    meals.push({ meal, food, cal });
    const mealLog = document.getElementById('meal-log');
    mealLog.innerHTML = '<table style="width:100%;font-size:0.85rem;border-collapse:collapse">' +
      meals.map(m => `<tr><td style="padding:6px 0;border-bottom:1px solid var(--border)">${m.meal}</td><td>${m.food}</td><td style="text-align:right;color:var(--muted)">${m.cal || '—'} kcal</td></tr>`).join('') +
      '</table>';
    document.getElementById('food-item').value = '';
    document.getElementById('food-cal').value = '';
  }

  // ── Study Sessions ──
  const sessions = [];
  function logStudy() {
    const sub = document.getElementById('study-subject').value;
    const start = document.getElementById('study-start').value;
    const end = document.getElementById('study-end').value;
    const topics = document.getElementById('study-topics').value;
    if (!start || !end) return;
    let [sh, sm] = start.split(':').map(Number);
    let [eh, em] = end.split(':').map(Number);
    let mins = (eh * 60 + em) - (sh * 60 + sm);
    if (mins <= 0) return;
    const hrs = Math.floor(mins / 60);
    const remMin = mins % 60;
    const durStr = hrs > 0 ? `${hrs}h ${remMin}m` : `${remMin}m`;
    sessions.push({ sub, start, end, topics, durStr });
    const colors = { Mathematics:'badge-green', Physics:'badge-blue', Chemistry:'badge-orange', English:'badge-purple', Default:'badge-gray' };
    const badge = colors[sub] || colors.Default;
    const container = document.getElementById('study-sessions');
    const div = document.createElement('div');
    div.style = 'padding:12px 0;border-bottom:1px solid var(--border)';
    div.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center"><strong>${sub}</strong><span class="badge ${badge}">${durStr}</span></div><div style="font-size:0.82rem;color:var(--muted);margin-top:4px">${start} – ${end}${topics ? ' · ' + topics : ''}</div>`;
    container.insertBefore(div, container.firstChild);
  }

  // ── Assignments ──
  function markDone(btn) {
    const row = btn.closest('tr');
    row.querySelector('.badge:last-of-type').textContent = 'Done';
    row.querySelector('.badge:last-of-type').className = 'badge badge-green';
    btn.disabled = true;
    btn.textContent = '✓';
  }

  function addAssignment() {
    const sub = document.getElementById('new-assignment-sub').value;
    const task = document.getElementById('new-assignment-task').value;
    const due = document.getElementById('new-assignment-due').value;
    if (!sub || !task) return;
    const tbody = document.getElementById('assignment-table');
    const tr = document.createElement('tr');
    tr.innerHTML = `<td><span class="badge badge-gray">${sub}</span></td><td>${task}</td><td>${due || '—'}</td><td><span class="badge badge-gray">Pending</span></td><td><button class="btn btn-secondary btn-sm" onclick="markDone(this)">Mark Done</button></td>`;
    tbody.appendChild(tr);
    document.getElementById('new-assignment-sub').value = '';
    document.getElementById('new-assignment-task').value = '';
    document.getElementById('new-assignment-due').value = '';
  }

  // ── Study Bar Chart ──
  const studyData = [4.5, 6, 5, 3.2, 7, 5.5, 3];
  const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const chartEl = document.getElementById('study-chart');
  const maxVal = Math.max(...studyData);
  studyData.forEach((val, i) => {
    const grp = document.createElement('div');
    grp.className = 'bar-group';
    const bar = document.createElement('div');
    bar.className = 'bar';
    const pct = Math.round((val / maxVal) * 100);
    bar.style.height = pct + '%';
    bar.style.background = i === 3 ? 'var(--accent)' : '#9FE1CB';
    const lbl = document.createElement('div');
    lbl.className = 'bar-label';
    lbl.textContent = days[i];
    grp.appendChild(bar);
    grp.appendChild(lbl);
    chartEl.appendChild(grp);
  });
