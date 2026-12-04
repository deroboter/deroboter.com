(function () {
  'use strict';

  const sections = {
    home: { title: 'DEROBOTER', width: 710, height: 620 },
    news: { title: 'News', width: 650, height: 570 },
    music: { title: 'Music', width: 710, height: 590 },
    mixes: { title: 'Mixes', width: 620, height: 520 },
    shows: { title: 'Shows', width: 680, height: 520 },
    presskit: { title: 'Press Kit', width: 670, height: 590 },
    contact: { title: 'Contact', width: 580, height: 520 }
  };
  const windows = document.getElementById('windows');
  const alertBox = document.getElementById('virus-alert');
  const desktopIcons = document.querySelector('.desktop-icons');
  const compact = window.matchMedia('(max-width: 700px)');
  let z = 10;
  let openCount = 0;
  let selectedIcon = null;
  let trashTaps = 0;
  let trashTime = 0;
  let typing = '';
  let konamiStep = 0;
  let idleTimer;
  let infectionTimer;
  let cleaned = false;

  const konami = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  const virusUrl = window.SITE_CONTENT.music.find(item => item.title === 'Cybernetic Mind Virus').link_url;
  document.getElementById('transmit').href = virusUrl;

  function front(windowElement) {
    document.querySelectorAll('.window').forEach(item => item.classList.remove('front'));
    windowElement.classList.add('front');
    windowElement.style.zIndex = String(++z);
  }

  function topWindow() {
    return Array.from(windows.querySelectorAll('.window')).sort((a, b) => Number(b.style.zIndex) - Number(a.style.zIndex))[0];
  }

  function closeWindow(windowElement) {
    windowElement.remove();
    const next = topWindow();
    if (next) front(next);
  }

  function openWindow(section) {
    if (!(section in sections)) return;
    const existing = windows.querySelector(`[data-window="${section}"]`);
    if (existing) {
      front(existing);
      if (compact.matches) existing.scrollIntoView({ block: 'start', behavior: 'smooth' });
      return;
    }
    const config = sections[section];
    const windowElement = document.createElement('section');
    const id = `content-${section}`;
    windowElement.className = 'window';
    windowElement.dataset.window = section;
    windowElement.setAttribute('role', 'region');
    windowElement.setAttribute('aria-label', `${config.title} window`);
    windowElement.tabIndex = -1;
    windowElement.style.setProperty('--top', `${28 + (openCount % 6) * 26}px`);
    windowElement.style.setProperty('--left', `${34 + (openCount % 6) * 28}px`);
    windowElement.style.setProperty('--width', `${config.width}px`);
    windowElement.style.setProperty('--height', `${config.height}px`);
    windowElement.innerHTML = `<div class="title-bar"><button class="close-box" type="button" aria-label="Close ${config.title}"></button><span class="title">${config.title}</span></div><div class="window-main"><div class="window-scroll" id="${id}" tabindex="0"><div class="content">${window.renderSiteSection(section)}</div></div><div class="scroll-rail" aria-label="Scroll controls"><button type="button" data-scroll="-1" aria-label="Scroll up">▲</button><div class="rail-space" aria-hidden="true"></div><button type="button" data-scroll="1" aria-label="Scroll down">▼</button></div></div><div class="window-footer"><button type="button" data-horizontal="-1" aria-label="Scroll left">◀</button><button type="button" data-horizontal="1" aria-label="Scroll right">▶</button><span>${section === 'home' ? 'MACHINE FUNK // IDM' : 'DEROBOTER / ' + config.title.toUpperCase()}</span><div class="grow-box" aria-hidden="true"></div></div>`;
    windows.append(windowElement);
    front(windowElement);
    openCount += 1;
    if (openCount >= 5) showAlert();
    if (openCount >= 3 && !cleaned) infect();
    if (compact.matches && openCount > 1) windowElement.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }

  function infect() { document.body.classList.add('infected'); }
  function disinfect() { document.body.classList.remove('infected'); cleaned = true; alertBox.hidden = true; clearTimeout(infectionTimer); clearTimeout(idleTimer); }
  function terminal(on) { document.body.classList.toggle('terminal', on); alertBox.hidden = true; }
  function restart() {
    terminal(false);
    disinfect();
    windows.replaceChildren();
    openCount = 0;
    const url = new URL(location.href);
    url.searchParams.delete('terminal');
    url.searchParams.delete('infected');
    history.replaceState(null, '', url);
    openWindow('home');
  }

  function showAlert() {
    if (cleaned || sessionStorage.getItem('cmv-alert-seen') || !alertBox.hidden) return;
    sessionStorage.setItem('cmv-alert-seen', '1');
    infect();
    alertBox.hidden = false;
  }

  function scheduleIdle() {
    clearTimeout(idleTimer);
    clearTimeout(infectionTimer);
    if (!cleaned && !document.body.classList.contains('infected')) infectionTimer = setTimeout(infect, 18000);
    idleTimer = setTimeout(showAlert, 28000);
  }

  desktopIcons.addEventListener('click', event => {
    const icon = event.target.closest('.desktop-icon');
    if (!icon) return;
    if (icon.hasAttribute('data-trash')) {
      const now = Date.now();
      trashTaps = now - trashTime < 1600 ? trashTaps + 1 : 1;
      trashTime = now;
      if (trashTaps >= 3) { terminal(!document.body.classList.contains('terminal')); trashTaps = 0; }
      return;
    }
    if (selectedIcon) selectedIcon.classList.remove('selected');
    selectedIcon = icon;
    icon.classList.add('selected');
    if (compact.matches || event.detail === 0) openWindow(icon.dataset.section);
  });
  desktopIcons.addEventListener('dblclick', event => {
    const icon = event.target.closest('.desktop-icon[data-section]');
    if (icon && !compact.matches) openWindow(icon.dataset.section);
  });
  desktopIcons.addEventListener('keydown', event => {
    const icon = event.target.closest('.desktop-icon[data-section]');
    if (icon && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      openWindow(icon.dataset.section);
    }
  });

  windows.addEventListener('click', event => {
    const windowElement = event.target.closest('.window');
    if (!windowElement) return;
    front(windowElement);
    if (event.target.closest('.close-box')) closeWindow(windowElement);
    const scrollButton = event.target.closest('[data-scroll]');
    if (scrollButton) windowElement.querySelector('.window-scroll').scrollBy({ top: Number(scrollButton.dataset.scroll) * 130, behavior: 'smooth' });
    const horizontalButton = event.target.closest('[data-horizontal]');
    if (horizontalButton) windowElement.querySelector('.window-scroll').scrollBy({ left: Number(horizontalButton.dataset.horizontal) * 130, behavior: 'smooth' });
  });
  windows.addEventListener('pointerdown', event => {
    const bar = event.target.closest('.title-bar');
    const windowElement = event.target.closest('.window');
    if (!windowElement) return;
    front(windowElement);
    if (!bar || event.target.closest('button') || compact.matches || event.pointerType === 'touch') return;
    const startX = event.clientX;
    const startY = event.clientY;
    const left = parseFloat(windowElement.style.getPropertyValue('--left'));
    const top = parseFloat(windowElement.style.getPropertyValue('--top'));
    bar.setPointerCapture(event.pointerId);
    const move = moveEvent => {
      const maxLeft = Math.max(0, innerWidth - windowElement.offsetWidth - 115);
      const maxTop = Math.max(0, innerHeight - windowElement.offsetHeight - 60);
      windowElement.style.setProperty('--left', `${Math.max(0, Math.min(maxLeft, left + moveEvent.clientX - startX))}px`);
      windowElement.style.setProperty('--top', `${Math.max(0, Math.min(maxTop, top + moveEvent.clientY - startY))}px`);
    };
    const stop = () => { bar.removeEventListener('pointermove', move); bar.removeEventListener('pointerup', stop); bar.removeEventListener('pointercancel', stop); };
    bar.addEventListener('pointermove', move);
    bar.addEventListener('pointerup', stop);
    bar.addEventListener('pointercancel', stop);
  });

  const menuBar = document.getElementById('menu-bar');
  function closeMenus() {
    menuBar.querySelectorAll('.menu-group.active').forEach(group => {
      group.classList.remove('active');
      group.querySelector('.menu-trigger').setAttribute('aria-expanded', 'false');
    });
  }
  function toggleMenu(group) {
    const active = group.classList.contains('active');
    closeMenus();
    if (!active) { group.classList.add('active'); group.querySelector('.menu-trigger').setAttribute('aria-expanded', 'true'); }
  }
  menuBar.addEventListener('click', event => {
    const trigger = event.target.closest('.menu-trigger');
    if (trigger) { toggleMenu(trigger.closest('.menu-group')); return; }
    const item = event.target.closest('[role="menuitem"]');
    if (!item) return;
    if (item.dataset.open) openWindow(item.dataset.open);
    if (item.dataset.action === 'infect') { cleaned = false; infect(); }
    if (item.dataset.action === 'disinfect') disinfect();
    if (item.dataset.action === 'restart') restart();
    if (item.dataset.action === 'close') { const top = topWindow(); if (top) closeWindow(top); }
    if (item.dataset.action === 'front') { const top = topWindow(); if (top) { front(top); top.focus(); } }
    closeMenus();
    item.closest('.menu-group').querySelector('.menu-trigger').focus();
  });
  menuBar.addEventListener('keydown', event => {
    const group = event.target.closest('.menu-group');
    if (!group) return;
    const items = Array.from(group.querySelectorAll('[role="menuitem"]'));
    const index = items.indexOf(event.target);
    if (event.key === 'ArrowDown') { event.preventDefault(); if (!group.classList.contains('active')) toggleMenu(group); items[Math.min(index + 1, items.length - 1)].focus(); }
    if (event.key === 'ArrowUp' && index >= 0) { event.preventDefault(); items[Math.max(index - 1, 0)].focus(); }
    if (event.key === 'Escape') { closeMenus(); group.querySelector('.menu-trigger').focus(); }
  });
  document.addEventListener('click', event => { if (!event.target.closest('#menu-bar')) closeMenus(); });

  document.getElementById('alert-close').addEventListener('click', () => { alertBox.hidden = true; });
  document.getElementById('quarantine').addEventListener('click', disinfect);
  document.getElementById('transmit').addEventListener('click', () => { alertBox.hidden = true; });
  document.getElementById('terminal-exit').addEventListener('click', () => terminal(false));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') { alertBox.hidden = true; closeMenus(); return; }
    if (event.target.matches('input,textarea,[contenteditable="true"]')) return;
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    typing = (typing + (key.length === 1 ? key : '')).slice(-3);
    if (typing === 'cmv') { terminal(true); typing = ''; }
    if (typing === 'mac') { terminal(false); typing = ''; }
    konamiStep = key === konami[konamiStep] ? konamiStep + 1 : (key === konami[0] ? 1 : 0);
    if (konamiStep === konami.length) { terminal(true); konamiStep = 0; }
  });

  const audio = document.getElementById('menu-audio');
  const play = document.getElementById('menu-play');
  const meter = document.getElementById('menu-meter');
  play.addEventListener('click', () => {
    if (audio.paused) audio.play().catch(() => { play.setAttribute('aria-label', 'Audio unavailable'); });
    else audio.pause();
  });
  audio.addEventListener('play', () => { play.textContent = 'Ⅱ'; play.setAttribute('aria-label', 'Pause mix1'); });
  audio.addEventListener('pause', () => { play.textContent = '▶'; play.setAttribute('aria-label', 'Play mix1'); });
  audio.addEventListener('timeupdate', () => { const step = Math.floor(audio.currentTime / 2) % 6; meter.textContent = '▮'.repeat(step) + '▯'.repeat(5 - step); });
  audio.addEventListener('ended', () => { meter.textContent = '▮▯▯▯▯'; });

  const params = new URLSearchParams(location.search);
  if (params.has('terminal')) terminal(true);
  if (params.has('infected')) infect();
  openWindow('home');
  ['pointerdown', 'keydown'].forEach(type => document.addEventListener(type, scheduleIdle, { passive: true }));
  scheduleIdle();
})();
