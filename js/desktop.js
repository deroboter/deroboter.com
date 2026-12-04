(function () {
  'use strict';

  const sections = {
    home: { title: 'DEROBOTER', width: 710, height: 670 },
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
  const recentKeys = [];
  let idleTimer;
  let infectionTimer;
  let titleTimer;
  let cleaned = false;
  let alertOpener = null;
  let terminalOpener = null;

  const konami = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  const virusUrl = window.SITE_CONTENT.music.find(item => item.title === 'Cybernetic Mind Virus')?.link_url || 'https://schematicmusiccompany.bandcamp.com/album/cybernetic-mind-virus';
  document.getElementById('transmit').href = virusUrl;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const scrollBehavior = () => reducedMotion.matches ? 'auto' : 'smooth';
  const terminalScreen = document.getElementById('terminal-screen');
  const terminalHistory = document.getElementById('terminal-history');
  const terminalInput = document.getElementById('terminal-input');
  const modeStatus = document.getElementById('mode-status');

  function focusScroll(windowElement) { windowElement.querySelector('.window-scroll').focus({ preventScroll: true }); }

  function updateScrollThumb(scroll) {
    const space = scroll.closest('.window-main').querySelector('.rail-space');
    const thumb = space.firstElementChild;
    const available = space.clientHeight;
    const extent = scroll.scrollHeight - scroll.clientHeight;
    const height = extent > 0 ? Math.max(24, available * scroll.clientHeight / scroll.scrollHeight) : available;
    thumb.style.height = `${Math.min(available, height)}px`;
    thumb.style.top = `${extent > 0 ? scroll.scrollTop / extent * Math.max(0, available - height) : 0}px`;
  }

  function glitchTitle() {
    const title = topWindow()?.querySelector('.title');
    document.querySelectorAll('.window .title').forEach(item => { item.textContent = item.dataset.title; });
    if (!title || !document.body.classList.contains('infected')) return;
    const original = title.dataset.title;
    const index = Math.floor(Math.random() * original.length);
    title.textContent = original.slice(0, index) + '▓' + original.slice(index + 1);
  }

  function front(windowElement) {
    document.querySelectorAll('.window').forEach(item => item.classList.remove('front'));
    windowElement.classList.add('front');
    windowElement.style.zIndex = String(++z);
    if (document.body.classList.contains('infected')) requestAnimationFrame(glitchTitle);
  }

  function topWindow() {
    return Array.from(windows.querySelectorAll('.window')).sort((a, b) => Number(b.style.zIndex) - Number(a.style.zIndex))[0];
  }

  function closeWindow(windowElement) {
    const opener = windowElement._opener;
    windowElement.remove();
    const next = topWindow();
    if (next) front(next);
    if (opener?.isConnected) {
      const menuGroup = opener.closest('.menu-group');
      if (menuGroup && !menuGroup.classList.contains('active')) toggleMenu(menuGroup);
      opener.focus();
    }
    else if (next) focusScroll(next);
  }

  function openWindow(section, opener = document.activeElement) {
    if (!(section in sections) || !alertBox.hidden) return;
    const existing = windows.querySelector(`[data-window="${section}"]`);
    if (existing) {
      front(existing);
      existing._opener = opener;
      if (compact.matches) existing.scrollIntoView({ block: 'start', behavior: scrollBehavior() });
      focusScroll(existing);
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
    windowElement._opener = opener;
    const width = Math.min(config.width, innerWidth - 150);
    const height = Math.min(config.height, innerHeight - 90);
    windowElement.style.setProperty('--top', `${Math.min(28 + (openCount % 6) * 26, Math.max(0, innerHeight - 34 - height - 8))}px`);
    windowElement.style.setProperty('--left', `${Math.min(34 + (openCount % 6) * 28, Math.max(0, innerWidth - width - 8))}px`);
    windowElement.style.setProperty('--width', `${config.width}px`);
    windowElement.style.setProperty('--height', `${config.height}px`);
    windowElement.innerHTML = `<div class="title-bar"><button class="close-box" type="button" aria-label="Close ${config.title}"></button><span class="title" data-title="${config.title}">${config.title}</span></div><div class="window-main"><div class="window-scroll" id="${id}" tabindex="-1"><div class="content">${window.renderSiteSection(section)}</div></div><div class="scroll-rail"><button type="button" data-scroll="-1" aria-label="Scroll up">▲</button><div class="rail-space" aria-hidden="true"><div class="scroll-thumb"></div></div><button type="button" data-scroll="1" aria-label="Scroll down">▼</button></div></div><div class="window-footer"><button type="button" data-horizontal="-1" aria-label="Scroll left">◀</button><button type="button" data-horizontal="1" aria-label="Scroll right">▶</button><span>${section === 'home' ? 'MACHINE FUNK // IDM' : 'DEROBOTER / ' + config.title.toUpperCase()}</span><div class="grow-box" aria-hidden="true"></div></div>`;
    windows.append(windowElement);
    front(windowElement);
    const scroll = windowElement.querySelector('.window-scroll');
    scroll.addEventListener('scroll', () => updateScrollThumb(scroll), { passive: true });
    requestAnimationFrame(() => updateScrollThumb(scroll));
    openCount += 1;
    if (compact.matches && openCount > 1) windowElement.scrollIntoView({ block: 'start', behavior: scrollBehavior() });
    focusScroll(windowElement);
    if (openCount >= 5) showAlert();
    if (openCount >= 3 && !cleaned) infect();
  }

  function infect() { document.body.classList.add('infected'); clearInterval(titleTimer); glitchTitle(); if (!reducedMotion.matches) titleTimer = setInterval(glitchTitle, 3500); }
  function dismissAlert() { alertBox.hidden = true; document.getElementById('desktop').inert = false; document.getElementById('menu-bar').inert = false; if (alertOpener?.isConnected) alertOpener.focus(); alertOpener = null; }
  function disinfect() { document.body.classList.remove('infected'); cleaned = true; dismissAlert(); clearInterval(titleTimer); glitchTitle(); clearTimeout(infectionTimer); clearTimeout(idleTimer); }
  function terminal(on) {
    if (on === document.body.classList.contains('terminal')) return;
    if (on) terminalOpener = alertBox.hidden ? document.activeElement : alertOpener;
    if (!alertBox.hidden) dismissAlert();
    if (on) { clearTimeout(idleTimer); clearTimeout(infectionTimer); }
    document.body.classList.toggle('terminal', on);
    terminalScreen.hidden = !on;
    modeStatus.textContent = on ? 'Terminal mode active. Type help for commands.' : 'Mac desktop mode active.';
    if (on) { terminalInput.focus(); terminalInput.value = ''; }
    else { if (terminalOpener?.isConnected) terminalOpener.focus(); scheduleIdle(); }
  }
  function restart() {
    terminal(false);
    disinfect();
    cleaned = false;
    scheduleIdle();
    windows.replaceChildren();
    openCount = 0;
    const url = new URL(location.href);
    url.searchParams.delete('terminal');
    url.searchParams.delete('infected');
    history.replaceState(null, '', url);
    openWindow('home');
  }

  function showAlert() {
    if (cleaned || !alertBox.hidden || document.body.classList.contains('terminal')) return;
    try { if (sessionStorage.getItem('cmv-alert-seen')) return; sessionStorage.setItem('cmv-alert-seen', '1'); } catch (error) { /* Storage may be disabled; the alert still works. */ }
    infect();
    alertOpener = document.activeElement;
    alertBox.hidden = false;
    document.getElementById('desktop').inert = true;
    document.getElementById('menu-bar').inert = true;
    document.getElementById('quarantine').focus();
  }

  function scheduleIdle() {
    clearTimeout(idleTimer);
    clearTimeout(infectionTimer);
    if (document.body.classList.contains('terminal')) return;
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
    if (compact.matches || event.detail === 0) openWindow(icon.dataset.section, icon);
  });
  desktopIcons.addEventListener('dblclick', event => {
    const icon = event.target.closest('.desktop-icon[data-section]');
    if (icon && !compact.matches) openWindow(icon.dataset.section, icon);
  });
  desktopIcons.addEventListener('keydown', event => {
    const icon = event.target.closest('.desktop-icon[data-section]');
    if (icon && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      openWindow(icon.dataset.section, icon);
    }
  });

  windows.addEventListener('click', event => {
    const windowElement = event.target.closest('.window');
    if (!windowElement) return;
    front(windowElement);
    if (event.target.closest('.close-box')) closeWindow(windowElement);
    const scrollButton = event.target.closest('[data-scroll]');
    if (scrollButton) (compact.matches ? window : windowElement.querySelector('.window-scroll')).scrollBy({ top: Number(scrollButton.dataset.scroll) * 130, behavior: scrollBehavior() });
    const horizontalButton = event.target.closest('[data-horizontal]');
    if (horizontalButton) windowElement.querySelector('.window-scroll').scrollBy({ left: Number(horizontalButton.dataset.horizontal) * 130, behavior: scrollBehavior() });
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
      const maxLeft = Math.max(0, innerWidth - windowElement.offsetWidth - 8);
      const maxTop = Math.max(0, innerHeight - 34 - windowElement.offsetHeight - 8);
      windowElement.style.setProperty('--left', `${Math.max(0, Math.min(maxLeft, left + moveEvent.clientX - startX))}px`);
      windowElement.style.setProperty('--top', `${Math.max(0, Math.min(maxTop, top + moveEvent.clientY - startY))}px`);
    };
    const stop = () => { bar.removeEventListener('pointermove', move); bar.removeEventListener('pointerup', stop); bar.removeEventListener('pointercancel', stop); };
    bar.addEventListener('pointermove', move);
    bar.addEventListener('pointerup', stop);
    bar.addEventListener('pointercancel', stop);
  });
  window.addEventListener('resize', () => {
    windows.querySelectorAll('.window').forEach(item => {
      if (!compact.matches) {
        const left = Math.min(parseFloat(item.style.getPropertyValue('--left')), Math.max(0, innerWidth - item.offsetWidth - 8));
        const top = Math.min(parseFloat(item.style.getPropertyValue('--top')), Math.max(0, innerHeight - 34 - item.offsetHeight - 8));
        item.style.setProperty('--left', `${left}px`);
        item.style.setProperty('--top', `${top}px`);
      }
      updateScrollThumb(item.querySelector('.window-scroll'));
    });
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
    if (item.dataset.open) openWindow(item.dataset.open, item);
    if (item.dataset.action === 'infect') { cleaned = false; infect(); }
    if (item.dataset.action === 'disinfect') disinfect();
    if (item.dataset.action === 'restart') restart();
    if (item.dataset.action === 'close') { const top = topWindow(); if (top) closeWindow(top); }
    if (item.dataset.action === 'front') { const top = topWindow(); if (top) { front(top); top.focus(); } }
    closeMenus();
    if (!item.dataset.open && item.dataset.action !== 'front' && item.dataset.action !== 'close' && item.dataset.action !== 'restart') item.closest('.menu-group').querySelector('.menu-trigger').focus();
  });
  menuBar.addEventListener('keydown', event => {
    const group = event.target.closest('.menu-group');
    if (!group) return;
    const items = Array.from(group.querySelectorAll('[role="menuitem"]'));
    const index = items.indexOf(event.target);
    if (event.key === 'ArrowDown') { event.preventDefault(); if (!group.classList.contains('active')) toggleMenu(group); items[Math.min(index + 1, items.length - 1)].focus(); }
    if (event.key === 'ArrowUp' && index >= 0) { event.preventDefault(); items[Math.max(index - 1, 0)].focus(); }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      const groups = Array.from(menuBar.querySelectorAll('.menu-group'));
      const next = groups[(groups.indexOf(group) + (event.key === 'ArrowRight' ? 1 : groups.length - 1)) % groups.length];
      closeMenus();
      toggleMenu(next);
      next.querySelector('.menu-trigger').focus();
    }
    if (event.key === 'Escape') { closeMenus(); group.querySelector('.menu-trigger').focus(); }
  });
  menuBar.addEventListener('focusout', event => { if (!menuBar.contains(event.relatedTarget)) closeMenus(); });
  document.addEventListener('click', event => { if (!event.target.closest('#menu-bar')) closeMenus(); });

  document.getElementById('alert-close').addEventListener('click', dismissAlert);
  document.getElementById('quarantine').addEventListener('click', disinfect);
  document.getElementById('transmit').addEventListener('click', dismissAlert);
  document.getElementById('terminal-exit').addEventListener('click', () => terminal(false));
  const terminalSections = { about: 'home', news: 'news', music: 'music', mixes: 'mixes', shows: 'shows', press: 'presskit', contact: 'contact' };
  function terminalLine(message) {
    const line = document.createElement('div');
    line.textContent = message;
    terminalHistory.append(line);
    terminalHistory.scrollTop = terminalHistory.scrollHeight;
  }
  function terminalContent(section) {
    const source = document.createElement('div');
    source.innerHTML = window.renderSiteSection(section);
    const output = document.createElement('div');
    output.className = 'terminal-print';
    function visit(node) {
      if (node.nodeType === Node.TEXT_NODE) { output.append(document.createTextNode(node.textContent)); return; }
      if (node.nodeName === 'A') {
        const link = document.createElement('a');
        link.href = node.href;
        link.target = '_blank';
        link.rel = 'noopener';
        link.textContent = node.textContent;
        output.append(link, document.createTextNode('  '));
        return;
      }
      node.childNodes.forEach(visit);
      if (/^(DIV|P|H1|H2|LI|ARTICLE|UL|OL)$/.test(node.nodeName)) output.append(document.createTextNode('\n'));
      else if (/^(SPAN|STRONG|TIME)$/.test(node.nodeName)) output.append(document.createTextNode('  '));
    }
    source.childNodes.forEach(visit);
    terminalHistory.append(output);
    terminalHistory.scrollTop = terminalHistory.scrollHeight;
  }
  document.getElementById('terminal-form').addEventListener('submit', event => {
    event.preventDefault();
    const command = terminalInput.value.trim();
    terminalInput.value = '';
    terminalLine(`deroboter> ${command}`);
    const [verb, ...args] = command.toLowerCase().split(/\s+/);
    const section = terminalSections[args.join(' ')];
    if (verb === 'mac' || verb === 'exit') { terminal(false); return; }
    if (verb === 'help') terminalLine('help · ls · open <section> · cat <section> · bio · links · mac · exit');
    else if (verb === 'ls') terminalLine(Object.keys(terminalSections).join('  '));
    else if (verb === 'bio') terminalLine(window.SITE_CONTENT.welcome.bio);
    else if (verb === 'links') terminalContent('contact');
    else if ((verb === 'open' || verb === 'cat') && section) terminalContent(section);
    else if (command) terminalLine('COMMAND NOT FOUND. Type help.');
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (!alertBox.hidden) { dismissAlert(); return; }
      if (menuBar.querySelector('.menu-group.active')) { closeMenus(); return; }
      if (document.body.classList.contains('terminal')) { terminal(false); return; }
      const top = topWindow();
      if (top) closeWindow(top);
      return;
    }
    if (event.target.matches('input,textarea,[contenteditable="true"]')) return;
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    typing = (typing + (key.length === 1 ? key : '')).slice(-3);
    if (typing === 'cmv') { event.preventDefault(); terminal(true); typing = ''; }
    if (typing === 'mac') { terminal(false); typing = ''; }
    recentKeys.push(key);
    if (recentKeys.length > konami.length) recentKeys.shift();
    if (recentKeys.length === konami.length && recentKeys.every((entry, index) => entry === konami[index])) { event.preventDefault(); terminal(true); recentKeys.length = 0; }
  });

  const audio = document.getElementById('menu-audio');
  const play = document.getElementById('menu-play');
  const meter = document.getElementById('menu-meter');
  const playerLabel = document.getElementById('player-label');
  function audioUnavailable() { playerLabel.textContent = 'N/A'; playerLabel.closest('.mini-player').classList.add('unavailable'); meter.textContent = 'N/A'; play.textContent = '×'; play.setAttribute('aria-label', 'Audio unavailable'); }
  play.addEventListener('click', () => {
    if (audio.paused) audio.play().catch(audioUnavailable);
    else audio.pause();
  });
  audio.addEventListener('play', () => { playerLabel.textContent = 'MIX1'; playerLabel.closest('.mini-player').classList.remove('unavailable'); play.textContent = 'Ⅱ'; play.setAttribute('aria-label', 'Pause mix1'); });
  audio.addEventListener('pause', () => { if (audio.error) return; play.textContent = '▶'; play.setAttribute('aria-label', 'Play mix1'); });
  audio.addEventListener('timeupdate', () => { const step = Math.floor(audio.currentTime / 2) % 6; meter.textContent = '▮'.repeat(step) + '▯'.repeat(5 - step); });
  audio.addEventListener('ended', () => { meter.textContent = '▮▯▯▯▯'; });
  audio.addEventListener('error', audioUnavailable);

  const params = new URLSearchParams(location.search);
  openWindow('home');
  if (params.has('infected')) infect();
  if (params.has('terminal')) terminal(true);
  ['pointerdown', 'keydown'].forEach(type => document.addEventListener(type, scheduleIdle, { passive: true }));
  scheduleIdle();
})();
