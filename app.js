(() => {
  const Match = window.KrikbuzzMatch;
  const state = { ...Match.createDemoMatch(), voters: 2481, miVotes: 38, cskVotes: 62, myVote: 'CSK' };
  const commentary = {
    0: 'Dot ball. A sharp lift off the surface and there was nowhere to go. Mumbai keep the squeeze on.',
    1: 'Worked away neatly into the deep. They settle for one and keep the scoreboard ticking.',
    2: 'Picked up beautifully! It clears the rope and Chennai are right back in the contest.',
    4: 'Timed sweetly through the gap. The fielder gives chase, but that is four more.',
    6: 'Straight into the stands! What a hit under pressure — the crowd is on its feet.',
    W: 'Gone! The slower ball does the trick. A big moment for Mumbai right when Chennai needed a push.'
  };
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const score = $('#current-score');
  const overLabel = $('#current-overs');
  const events = $('#commentary-list');
  const ballStrip = $('#over-balls');
  const toast = $('#toast');
  let toastTimer;
  let finishing = false;

  const oversText = () => Match.oversText(state);
  const ballsRemaining = () => Match.ballsRemaining(state);
  const runsNeeded = () => Math.max(0, state.target - state.runs);
  const esc = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2300);
  }

  function updateScore() {
    score.innerHTML = `${state.runs}<span>/${state.wickets}</span>`;
    overLabel.textContent = oversText();
    $('#runs-needed').textContent = runsNeeded();
    $('#balls-left').textContent = ballsRemaining();
    $('#required-rate').textContent = ballsRemaining() ? (runsNeeded() * 6 / ballsRemaining()).toFixed(2) : '—';
    $('#over-total').innerHTML = `${state.lastOverRuns} <small>RUNS</small>`;
    $('.over-chip').textContent = `${state.balls === 0 ? 18 : 19 + Math.floor((state.balls - 1) / 6)}TH OVER`;
    $('#chase-label').textContent = state.runs >= state.target ? 'CHENNAI HAVE WON' : 'CHENNAI NEED';
    $('#mi-percent').textContent = `${state.miVotes}%`;
    $('#csk-percent').textContent = `${state.cskVotes}%`;
    $('#poll-mi-percent').textContent = `${state.miVotes}%`;
    $('#poll-csk-percent').textContent = `${state.cskVotes}%`;
    $('#poll-mi-bar').style.width = `${state.miVotes}%`;
    $('#poll-csk-bar').style.width = `${state.cskVotes}%`;
    const sideText = state.runs >= state.target ? 'Chennai have chased it down in style.' : runsNeeded() <= 18 ? 'Chennai have the edge. The finish is in sight.' : runsNeeded() <= 30 ? 'Chennai have the edge, but this one’s still alive.' : 'Mumbai are clawing their way back into it.';
    $('#momentum-caption').textContent = sideText;
  }

  function currentOverNode(value) {
    const span = document.createElement('span');
    span.textContent = value === 0 ? '·' : String(value);
    if (value === 4 || value === 6) span.className = 'ball-four';
    if (value === 'W') span.className = 'ball-wicket';
    return span;
  }

  function paintOver() {
    ballStrip.replaceChildren(...state.lastOver.map(value => {
      const node = document.createElement('span');
      const isRuns = typeof value === 'number';
      node.className = `ball-dot ${value === 4 || value === 6 ? 'dot-four' : value === 0 ? 'dot-dot' : value === 'W' ? 'dot-wicket' : 'dot-single'}`;
      node.textContent = value === 0 ? '·' : String(value);
      return node;
    }));
    $('#overs-current').replaceChildren(...state.lastOver.map(currentOverNode));
  }

  function pushCommentary(value, ball) {
    const ballText = value === 'W' ? 'W' : String(value);
    const article = document.createElement('article');
    article.className = 'commentary-item latest-event';
    article.innerHTML = `<div class="event-marker"><span class="marker-ball ${value === 4 || value === 6 ? 'marker-four' : value === 0 ? 'marker-dot' : value === 'W' ? 'marker-wicket' : ''}">${ballText === '0' ? '·' : ballText}</span><span class="event-line"></span></div><div class="event-copy"><div class="event-meta"><strong>${esc(ball)}</strong><span>•</span><span>Jasprit Bumrah</span><span class="new-label">LATEST</span></div><p>${commentary[value]}</p></div>`;
    $$('.latest-event', events).forEach(node => node.classList.remove('latest-event'));
    events.prepend(article);
    const rows = $$('.commentary-item', events);
    rows.slice(6).forEach(row => row.remove());
  }

  function completeDemoLoop() {
    if (finishing) return;
    finishing = true;
    const winner = state.runs >= state.target ? 'Chennai Super Kings' : 'Mumbai Indians';
    $('#chase-label').textContent = `${winner.toUpperCase()} WIN`;
    $('#momentum-caption').textContent = `${winner} take the demo match. A new chase begins shortly.`;
    showToast(`${winner} win the demo match — rolling into the next chase.`);
    setTimeout(() => {
      Object.assign(state, Match.createDemoMatch());
      finishing = false;
      events.innerHTML = '<article class="commentary-item latest-event"><div class="event-marker"><span class="marker-ball">1</span><span class="event-line"></span></div><div class="event-copy"><div class="event-meta"><strong>18.0</strong><span>•</span><span>Jasprit Bumrah</span><span class="new-label">LATEST</span></div><p>A fresh demo chase begins. Chennai need 30 from the final two overs.</p></div></article>';
      paintOver();
      updateScore();
    }, 3100);
  }

  function deliverBall() {
    if (finishing) return;
    if (Match.isComplete(state)) {
      completeDemoLoop();
      return;
    }
    const delivery = Match.advanceBall(state);
    pushCommentary(delivery.value, delivery.ball);
    paintOver();
    updateScore();
    if (delivery.finished) {
      setTimeout(completeDemoLoop, 2300);
    }
  }

  function selectTab(tab) {
    $$('.feed-tab').forEach(button => {
      const active = button.dataset.view === tab;
      button.classList.toggle('active', active);
      button.setAttribute('aria-selected', String(active));
    });
    $$('.feed-view').forEach(view => view.classList.add('hidden-view'));
    $(`#${tab}-view`).classList.remove('hidden-view');
  }
  $$('.feed-tab').forEach(button => button.addEventListener('click', () => selectTab(button.dataset.view)));

  function setVote(team) {
    if (state.myVote === team) {
      showToast(`Your ${team === 'CSK' ? 'Chennai' : 'Mumbai'} pick is locked in.`);
      return;
    }
    if (state.myVote === 'CSK') state.cskVotes--;
    else if (state.myVote === 'MI') state.miVotes--;
    if (team === 'CSK') state.cskVotes++;
    else state.miVotes++;
    state.myVote = team;
    state.voters++;
    $$('.prediction-option').forEach(option => option.classList.toggle('chosen', option.dataset.team === team));
    $('#vote-count').textContent = `${state.voters.toLocaleString()} fans have called it`;
    $('#your-vote').innerHTML = `YOUR PICK <b>${team}</b>`;
    updateScore();
    showToast(`Your ${team === 'CSK' ? 'Chennai' : 'Mumbai'} prediction is in.`);
  }
  $$('.prediction-option').forEach(option => option.addEventListener('click', () => setVote(option.dataset.team)));
  $('#leader-cta').addEventListener('click', () => { $('#predictions').scrollIntoView({behavior:'smooth', block:'center'}); showToast('Make your call to climb the leaderboard.'); });

  const analystAnswer = question => {
    const q = question.toLowerCase();
    if (q.includes('need') || q.includes('chennai') || q.includes('win')) return `Chennai need ${runsNeeded()} from ${ballsRemaining()} balls, with ${10 - state.wickets} wickets in hand. That’s a required rate of ${$('#required-rate').textContent} an over — one boundary-packed over could turn it around.`;
    if (q.includes('danger') || q.includes('player') || q.includes('batter')) return 'Ruturaj Gaikwad is the one to watch: 68 from 39 balls so far. Shivam Dube’s power at the other end gives Chennai a second gear.';
    if (q.includes('mumbai') || q.includes('defend') || q.includes('bumrah')) return `Mumbai have 186 on the board and Bumrah has 24 from 3 overs. Chennai’s chase is still possible, but the next over is a huge one.`;
    if (q.includes('score') || q.includes('target') || q.includes('rate')) return `Chennai are ${state.runs}/${state.wickets} after ${oversText()} overs. The target is ${state.target}, so ${runsNeeded()} more runs are needed from ${ballsRemaining()} balls.`;
    return `Chennai are ${state.runs}/${state.wickets} after ${oversText()} overs, chasing ${state.target}. ${runsNeeded()} runs from ${ballsRemaining()} balls — Ruturaj Gaikwad is currently leading the charge.`;
  };

  function askQuestion(question) {
    const clean = question.trim();
    if (!clean) return;
    const answer = analystAnswer(clean);
    const panel = $('#ask-answer');
    panel.textContent = answer;
    panel.hidden = false;
    $('#ask-input').value = '';
    panel.scrollIntoView({behavior:'smooth', block:'nearest'});
  }
  $('#ask-form').addEventListener('submit', event => { event.preventDefault(); askQuestion($('#ask-input').value); });
  $$('.suggestion').forEach(button => button.addEventListener('click', () => askQuestion(button.textContent)));

  $('#chat-form').addEventListener('submit', event => {
    event.preventDefault();
    const input = $('#chat-input');
    const message = input.value.trim();
    if (!message) return;
    const item = document.createElement('div');
    item.className = 'chat-message own-message';
    item.innerHTML = `<span class="chat-avatar chat-avatar-dark">You</span><div class="chat-bubble"><div><strong>Stadium regular</strong><time>NOW</time></div><p>${esc(message)}</p></div>`;
    $('#chat-messages').append(item);
    $('#chat-messages').scrollTop = $('#chat-messages').scrollHeight;
    input.value = '';
  });

  let weekly = false;
  $('#leaderboard-toggle').addEventListener('click', event => {
    weekly = !weekly;
    event.currentTarget.innerHTML = `${weekly ? 'THIS WEEK' : 'THIS MATCH'} <span>⌄</span>`;
    const names = weekly ? [['AR','Arjun R.','8,420','avatar-amber'],['SK','Sneha K.','7,960','avatar-lavender'],['VK','Vikram K.','7,115','avatar-mint']] : [['AR','Arjun R.','2,840','avatar-amber'],['SK','Sneha K.','2,610','avatar-lavender'],['VK','Vikram K.','2,455','avatar-mint']];
    $('#leader-list').innerHTML = names.map((player,index) => `<div class="leader-row"><span class="leader-rank ${index===0?'rank-gold':''}">0${index+1}</span><span class="leader-avatar ${player[3]}">${player[0]}</span><span class="leader-name">${player[1]}</span><span class="leader-points">${player[2]} <small>PTS</small></span></div>`).join('');
  });

  $('#share-button').addEventListener('click', async () => {
    const shareData = { title: 'Krikbuzz Live — Match Centre', text: 'I’m following the MI vs CSK live demo on Krikbuzz Live.', url: location.href };
    try {
      if (navigator.share) await navigator.share(shareData);
      else if (navigator.clipboard) { await navigator.clipboard.writeText(location.href); showToast('Match link copied to clipboard.'); }
      else showToast('You’re watching Krikbuzz Live.');
    } catch (error) { if (error.name !== 'AbortError') showToast('You’re watching Krikbuzz Live.'); }
  });
  $('#catch-up').addEventListener('click', () => { events.scrollIntoView({behavior:'smooth', block:'start'}); showToast('You’re caught up with the latest ball.'); });
  $('#back-top').addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
  $('.search-button').addEventListener('click', () => showToast('Match search is coming soon.'));
  $('.match-more').addEventListener('click', () => showToast('You’re watching the always-on demo match.'));
  $('.chat-settings').addEventListener('click', () => showToast('Keep it friendly. Report tools are coming soon.'));
  $('#ask-input').addEventListener('keydown', event => { if (event.key === 'Escape') { $('#ask-answer').hidden = true; event.currentTarget.blur(); } });

  updateScore();
  paintOver();
  setInterval(deliverBall, 3000);
})();
