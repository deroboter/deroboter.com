(function () {
  'use strict';

  const data = window.SITE_CONTENT;
  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
  const external = (url, label, className = '') => `<a href="${escapeHtml(url)}" target="_blank" rel="noopener" class="${className}">${escapeHtml(label)}</a>`;
  const paragraphs = value => String(value).split('\n\n').map(part => `<p>${escapeHtml(part)}</p>`).join('');
  const heading = label => `<div class="section-kicker">${escapeHtml(label)}</div>`;

  function home() {
    const links = data.contact.links.slice(0, 4).map(link => external(link.url, link.label, 'mac-link')).join('');
    return `<div class="home-content"><div class="home-hero"><svg viewBox="0 0 32 32" aria-hidden="true"><use href="#robot"/></svg><div><h1>${escapeHtml(data.dj.name)}</h1><span>01 / ARTIST FILE</span></div></div><p class="tagline">${escapeHtml(data.dj.tagline)}</p><div class="bio">${paragraphs(data.welcome.bio)}</div><div class="home-links">${links}</div></div>`;
  }

  function news() {
    return heading('NEWS / TRANSMISSIONS') + `<ul class="entry-list">${data.news.map(item => `<li><div class="entry-date">${escapeHtml(item.date)}</div><h2>${external(item.link_url, item.title)}</h2><p>${escapeHtml(item.body)}</p></li>`).join('')}</ul>`;
  }

  function itemCards(items, label) {
    return heading(label) + `<div class="item-grid">${items.map(item => `<article class="item-card"><div class="item-type">${escapeHtml(item.type)}</div><h2>${escapeHtml(item.title)}</h2><p>${escapeHtml(item.description)}</p><div class="item-actions">${external(item.link_url, 'Listen ↗', 'mac-link')}${item.download_url ? external(item.download_url, 'Download ↗', 'mac-link') : ''}</div></article>`).join('')}</div>`;
  }

  function shows() {
    return heading('SHOWS / ARCHIVE') + `<ol class="shows-list">${data.shows.map(item => `<li><time>${escapeHtml(item.date)}</time><strong>${escapeHtml(item.venue)}</strong><span>${escapeHtml(item.city)}</span>${item.ticket_url ? external(item.ticket_url, 'Tickets ↗', 'mac-link') : ''}</li>`).join('')}</ol>`;
  }

  function press() {
    const kit = data.presskit;
    return `<div class="presskit-content">${heading('PRESS KIT')}<h2>Biography</h2><div class="press-copy">${paragraphs(kit.bio)}</div><h2>Highlights</h2><ul>${kit.highlights.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul><h2>Links</h2><ul>${kit.downloads.map(item => `<li>${external(item.url, item.label, 'mac-link')}</li>`).join('')}</ul></div>`;
  }

  function contact() {
    const links = data.contact.links.map(item => `<li>${external(item.url, `${item.platform} / ${item.label}`)}</li>`).join('');
    return `<div class="contact-content">${heading('CONTACT / LINKS')}<h2>Direct</h2><p class="contact-email"><a class="mac-link" href="mailto:${escapeHtml(data.contact.email)}">${escapeHtml(data.contact.email)}</a></p><h2>Network</h2><ul class="contact-links">${links}</ul></div>`;
  }

  const views = { home, news, music: () => itemCards(data.music, 'MUSIC / RELEASES'), mixes: () => itemCards(data.mixes, 'MIXES / SETS'), shows, presskit: press, contact };
  window.renderSiteSection = section => views[section]();
})();
