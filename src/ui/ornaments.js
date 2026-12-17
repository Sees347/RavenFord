for (const el of document.querySelectorAll('.ornate:not(nav)'))
  for (let i = 0; i < 4; i++)
    el.insertAdjacentHTML('beforeend', '<svg class="corner c' + i + '"><use href="#corner"/></svg>');

document.getElementById('retry').addEventListener('click', () => location.reload());

function loadFailure(message) {
  document.getElementById('load').classList.add('error');
  document.getElementById('loading').textContent = '无法展开战场';
  document.getElementById('advice').textContent = message;
  document.getElementById('meter').hidden = true;
  document.getElementById('retry').hidden = false;
}

export { loadFailure };
