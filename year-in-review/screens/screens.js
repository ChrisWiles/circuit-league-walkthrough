const sections = [...document.querySelectorAll('section[data-group]')];
const choices = [...document.querySelectorAll('.choose a')];
const viewer = document.querySelector('#full');
const area = viewer.querySelector('.image-scroll');
const image = viewer.querySelector('#image');
const previous = viewer.querySelector('#before');
const next = viewer.querySelector('#after');
let frames = [];
let index = 0;
let touch;

function selectGroup() {
  if (viewer.open) viewer.close();
  const active =
    sections.find((section) => section.dataset.group === location.hash.slice(1)) ?? sections[0];
  for (const section of sections) section.hidden = section !== active;
  for (const choice of choices) {
    if (choice.hash === '#' + active.dataset.group) choice.setAttribute('aria-current', 'page');
    else choice.removeAttribute('aria-current');
  }
  frames = [...active.querySelectorAll('.frame')];
  viewer.dataset.group = active.dataset.group;
  document.querySelector('#change').textContent =
    active.querySelector('h2').textContent + ' · ' + frames.length + ' images';
}

function showFrame(i) {
  const frame = frames[i];
  if (!frame) return;
  index = i;
  const title = frame.parentElement.querySelector('h3').textContent;
  const thumb = frame.querySelector('img');
  image.alt = thumb.alt;
  // Clear the last capture before loading a different one on a slow connection.
  image.removeAttribute('src');
  image.src = frame.href;
  viewer.querySelector('#original').href = frame.href;
  const shareIndex = frames.length - 1;
  viewer.querySelector('#progress').textContent =
    viewer.dataset.group === 'story'
      ? i === shareIndex
        ? 'Share preview'
        : 'Chapter ' + (i + 1) + ' of ' + shareIndex
      : i + 1 + ' of ' + frames.length;
  viewer.querySelector('#caption').textContent = title;
  previous.disabled = i === 0;
  next.disabled = i === frames.length - 1;
  if (!viewer.open) viewer.showModal();
  if (previous.disabled && document.activeElement === previous) next.focus();
  if (next.disabled && document.activeElement === next) previous.focus();
  area.scrollTop = 0;
}

image.addEventListener('error', () => {
  const thumb = frames[index]?.querySelector('img');
  if (thumb && image.src !== thumb.src) image.src = thumb.src;
});

for (const link of document.querySelectorAll('.frame')) {
  link.addEventListener('click', (event) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      event.shiftKey ||
      event.button !== 0 ||
      !viewer.showModal
    )
      return;
    event.preventDefault();
    showFrame(frames.indexOf(link));
  });
}
viewer.querySelector('#dismiss').addEventListener('click', () => viewer.close());
previous.addEventListener('click', () => showFrame(index - 1));
next.addEventListener('click', () => showFrame(index + 1));
viewer.addEventListener('keydown', (event) => {
  if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  showFrame(index + (event.key === 'ArrowRight' ? 1 : -1));
});
area.addEventListener(
  'touchstart',
  (event) => {
    touch = event.touches.length === 1 ? event.touches[0] : null;
  },
  { passive: true },
);
area.addEventListener(
  'touchcancel',
  () => {
    touch = null;
  },
  { passive: true },
);
area.addEventListener(
  'touchend',
  (event) => {
    if (!touch || event.touches.length) return;
    const dx = event.changedTouches[0].clientX - touch.clientX;
    const dy = event.changedTouches[0].clientY - touch.clientY;
    touch = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5)
      showFrame(index + (dx < 0 ? 1 : -1));
  },
  { passive: true },
);
window.addEventListener('hashchange', selectGroup);
selectGroup();
