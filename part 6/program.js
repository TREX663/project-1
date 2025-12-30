const sessions = {
  day1: [],
  day2: [],
  day3: []
};

const form = document.getElementById('sessionForm');
const resetBtn = document.getElementById('resetForm');
const dayButtons = document.querySelectorAll('.program-day-select button');
const sessionList = document.getElementById('sessionList');

let currentDay = 'day1';

function sortSessions(day) {
  sessions[day].sort((a, b) => a.start.localeCompare(b.start));
}

function renderSessions() {
  const items = sessions[currentDay];

  sessionList.innerHTML = '';

  if (!items.length) {
    const li = document.createElement('li');
    li.className = 'empty-state';
    li.textContent = 'No sessions yet for this day. Add a session using the form.';
    sessionList.appendChild(li);
    return;
  }

  items.forEach(session => {
    const li = document.createElement('li');
    li.className = 'session-card';

    li.innerHTML = `
      <div class="session-time">
        <div>${session.start}</div>
        <div>– ${session.end}</div>
      </div>
      <div class="session-body">
        <strong>${session.title}</strong>
        <div class="session-meta">
          ${session.papers ? session.papers : 'No papers assigned yet'}
        </div>
        <div class="session-tags">
          ${session.room ? `<span class="tag tag-room">${session.room}</span>` : ''}
          ${session.chair ? `<span class="tag tag-chair">Chair: ${session.chair}</span>` : ''}
        </div>
      </div>
    `;

    sessionList.appendChild(li);
  });
}

form.addEventListener('submit', e => {
  e.preventDefault();

  const title = document.getElementById('sessionTitle').value.trim();
  const day = document.getElementById('sessionDay').value;
  const start = document.getElementById('sessionStart').value;
  const end = document.getElementById('sessionEnd').value;
  const room = document.getElementById('sessionRoom').value.trim();
  const chair = document.getElementById('sessionChair').value.trim();
  const papers = document.getElementById('sessionPapers').value.trim();

  if (!title || !start || !end) return;

  sessions[day].push({ title, start, end, room, chair, papers });

  sortSessions(day);

  if (day === currentDay) {
    renderSessions();
  }

  form.reset();
});

resetBtn.addEventListener('click', () => form.reset());

dayButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    dayButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentDay = btn.dataset.day;
    renderSessions();
  });
});

// initial render
renderSessions();
