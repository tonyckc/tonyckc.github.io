(function () {
  'use strict';
  const section = document.querySelector('.basketball-break');
  if (!section) return;
  const find = name => section.querySelector('[data-' + name + ']');
  const player = find('basketball-player');
  const ball = find('basketball-ball');
  const spin = find('ball-spin');
  const net = find('basketball-net');
  const acceptance = find('acceptance');
  const burst = find('score-burst');
  const trail = find('ball-trail');
  const shadow = find('player-shadow');
  const toggle = find('basketball-toggle');
  const replay = find('basketball-replay');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const duration = 7200;
  let elapsed = motion.matches ? 4700 : 0;
  let paused = motion.matches;
  let playOnce = false;
  let inView = true;
  let frame = 0;
  let previousTime = null;
  const clamp = x => Math.max(0, Math.min(1, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
  const point = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
  const colors = ['#e9ad43', '#5b91c0', '#649d7c', '#dd8b77'];
  const confetti = Array.from({length: 28}, (_, i) => {
    const node = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    node.setAttribute('width', i % 3 === 0 ? '4' : '6');
    node.setAttribute('height', i % 3 === 0 ? '7' : '3');
    node.setAttribute('rx', '1');
    node.setAttribute('fill', colors[i % colors.length]);
    find('basketball-confetti').appendChild(node);
    return node;
  });

  function arm(name, shoulder, elbow, hand) {
    const d = 'M' + shoulder.join(' ') + 'Q' + elbow.join(' ') + ' ' + hand.join(' ');
    find('arm-' + name).setAttribute('d', d);
    find('arm-' + name + '-outline').setAttribute('d', d);
    find('hand-' + name).setAttribute('cx', hand[0]);
    find('hand-' + name).setAttribute('cy', hand[1]);
  }

  function render(t) {
    const windup = ease((t - 500) / 650);
    const release = ease((t - 1150) / 300);
    const landing = ease((t - 1450) / 650);
    const celebrate = ease((t - 3400) / 360);
    const reset = ease((t - 6500) / 700);
    const jump = (8 * windup - 30 * release) * (1 - landing);
    player.setAttribute('transform', 'translate(150 ' + (212 + jump) + ')');
    shadow.setAttribute('rx', 35 + jump * .3);
    let rightElbow = point([34, -64], [27, -114], release);
    let rightHand = point([44, -83], [43, -138], release);
    let leftElbow = point([-27, -66], [-10, -120], release);
    let leftHand = point([28, -78], [29, -138], release);
    rightElbow = point(rightElbow, [40, -111], celebrate);
    rightHand = point(rightHand, [36, -140], celebrate);
    leftElbow = point(leftElbow, [-40, -109], celebrate);
    leftHand = point(leftHand, [-34, -137], celebrate);
    rightElbow = point(rightElbow, [34, -64], reset);
    rightHand = point(rightHand, [44, -83], reset);
    leftElbow = point(leftElbow, [-27, -66], reset);
    leftHand = point(leftHand, [28, -78], reset);
    arm('front', [18, -91], rightElbow, rightHand);
    arm('back', [-17, -91], leftElbow, leftHand);
    find('player-smile').setAttribute('d', celebrate > .5 && reset < .5 ? 'M-6-110Q2-101 11-112' : 'M-5-108Q2-104 10-110');

    let x, y, opacity = 1;
    if (t < 1450) {
      x = 150 + rightHand[0] + 6;
      y = 212 + jump + rightHand[1] - 8;
    } else if (t < 3300) {
      const u = (t - 1450) / 1850;
      x = (1-u)*(1-u)*199 + 2*(1-u)*u*410 + u*u*617;
      y = (1-u)*(1-u)*44 + 2*(1-u)*u*(-30) + u*u*89;
    } else if (t < 3900) {
      const u = (t - 3300) / 600;
      x = 617 + u * 9;
      y = 89 + 115 * u * u;
    } else if (t < 4700) {
      const u = (t - 3900) / 800;
      x = 626 + u * 34;
      y = 204 - 48 * Math.sin(Math.PI * u);
      opacity = 1 - ease((t - 4300) / 400);
    } else {
      x = 200;
      y = 121;
      opacity = reset;
    }
    ball.setAttribute('transform', 'translate(' + x + ' ' + y + ')');
    ball.setAttribute('opacity', opacity);
    spin.setAttribute('transform', 'rotate(' + ((t - 1450) * .22) + ')');
    trail.setAttribute('opacity', t > 1650 && t < 3300 ? .35 * Math.sin(Math.PI * (t - 1450) / 1850) : 0);
    const netWobble = t > 3300 && t < 3900 ? Math.sin((t - 3300) / 600 * Math.PI) * .2 : 0;
    net.setAttribute('transform', 'translate(0 91) scale(1 ' + (1 + netWobble) + ') translate(0 -91)');

    const success = ease((t - 3380) / 280) * (1 - reset);
    acceptance.setAttribute('opacity', success);
    acceptance.setAttribute('transform', 'translate(398 ' + (148 + 12 * (1 - success)) + ') scale(' + (.9 + .1 * success) + ')');
    burst.setAttribute('opacity', success);
    burst.setAttribute('transform', 'translate(617 ' + (55 - 5 * success) + ')');
    confetti.forEach((node, i) => {
      const age = (t - 3400 - (i % 5) * 55) / 1650;
      const angle = (i * 2.39996);
      const speed = 42 + (i % 7) * 13;
      const progress = clamp(age);
      const px = 415 + Math.cos(angle) * speed * progress * 1.7;
      const py = 112 - (65 + (i % 4) * 17) * progress + 150 * progress * progress;
      node.setAttribute('transform', 'translate(' + px + ' ' + py + ') rotate(' + (i * 31 + progress * 230) + ')');
      node.setAttribute('opacity', age < 0 || age > 1 ? 0 : (1 - Math.pow(progress, 3)) * (1 - reset));
    });
    section.dataset.phase = t < 1150 ? 'ready' : t < 1450 ? 'shooting' : t < 3300 ? 'flight' : t < 3400 ? 'score' : t < 6500 ? 'accepted' : 'reset';
  }

  function updateButton() {
    toggle.textContent = paused ? 'Play' : 'Pause';
    toggle.setAttribute('aria-label', (paused ? 'Play' : 'Pause') + ' basketball animation');
    section.dataset.playing = String(!paused);
  }
  function tick(now) {
    frame = 0;
    if (paused || !inView || document.hidden) { previousTime = null; return; }
    if (previousTime !== null) elapsed += Math.min(now - previousTime, 64);
    previousTime = now;
    if (playOnce && elapsed >= 4700) { elapsed = 4700; paused = true; updateButton(); }
    else elapsed %= duration;
    render(elapsed);
    if (!paused) frame = requestAnimationFrame(tick);
  }
  function schedule() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    previousTime = null;
    if (!paused && inView && !document.hidden) frame = requestAnimationFrame(tick);
  }
  toggle.addEventListener('click', () => {
    paused = !paused;
    if (!paused && playOnce && elapsed >= 4700) elapsed = 0;
    updateButton(); schedule();
  });
  replay.addEventListener('click', () => {
    elapsed = 0; paused = false; playOnce = motion.matches;
    render(elapsed); updateButton(); schedule();
  });
  motion.addEventListener('change', () => {
    paused = motion.matches; playOnce = motion.matches;
    elapsed = motion.matches ? 4700 : 0;
    render(elapsed); updateButton(); schedule();
  });
  document.addEventListener('visibilitychange', schedule);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => { inView = entries[0].isIntersecting; schedule(); }, {threshold: .05}).observe(section);
  }
  section.querySelector('.basketball-controls').hidden = false;
  render(elapsed); updateButton(); schedule();
}());
