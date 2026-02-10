/**
 * DEROBOTER Desktop
 */

(function() {
    'use strict';

    const content = window.SITE_CONTENT || {};
    let activeMenu = null;

    function init() {
        initMenuBar();
        initMiniPlayer();
        initNavigation();
        initAboutDialog();
        navigateTo('home');
    }

    // Menu Bar
    function initMenuBar() {
        const bar = document.getElementById('menu-bar');

        bar.addEventListener('click', e => {
            const item = e.target.closest('.menu-item');
            const opt = e.target.closest('.menu-option');

            if (opt) {
                const action = opt.dataset.action;
                const target = opt.dataset.target;
                if (action === 'nav' && target) navigateTo(target);
                else if (action === 'about') showAbout();
                else if (action === 'restart') location.reload();
                closeMenus();
                return;
            }

            if (item) {
                if (activeMenu === item) closeMenus();
                else {
                    closeMenus();
                    item.classList.add('active');
                    activeMenu = item;
                }
            }
        });

        bar.addEventListener('mouseover', e => {
            if (!activeMenu) return;
            const item = e.target.closest('.menu-item');
            if (item && item !== activeMenu) {
                closeMenus();
                item.classList.add('active');
                activeMenu = item;
            }
        });

        document.addEventListener('click', e => {
            if (!e.target.closest('#menu-bar') && activeMenu) closeMenus();
        });
    }

    function closeMenus() {
        document.querySelectorAll('.menu-item.active').forEach(m => m.classList.remove('active'));
        activeMenu = null;
    }

    // Navigation
    function initNavigation() {
        const sidebar = document.getElementById('sidebar');

        sidebar.addEventListener('click', e => {
            const icon = e.target.closest('.nav-icon');
            if (icon?.dataset.section) navigateTo(icon.dataset.section);
        });

        sidebar.addEventListener('keydown', e => {
            if (e.key === 'Enter') {
                const icon = e.target.closest('.nav-icon');
                if (icon?.dataset.section) navigateTo(icon.dataset.section);
            }
        });
    }

    function navigateTo(section) {
        document.querySelectorAll('.nav-icon').forEach(i => {
            i.classList.toggle('selected', i.dataset.section === section);
        });

        const titles = {
            home: 'DEROBOTER',
            news: 'News',
            music: 'Music',
            mixes: 'Mixes',
            shows: 'Past Shows',
            presskit: 'Press Kit',
            contact: 'Contact'
        };
        document.querySelector('.window-title').textContent = titles[section] || 'DEROBOTER';

        const el = document.getElementById('content');
        el.innerHTML = render(section);
        el.scrollTop = 0;
    }

    // Rendering
    function render(section) {
        switch (section) {
            case 'home': return renderHome();
            case 'news': return renderNews();
            case 'music': return renderMusic();
            case 'mixes': return renderMixes();
            case 'shows': return renderShows();
            case 'presskit': return renderPressKit();
            case 'contact': return renderContact();
            default: return '';
        }
    }

    function renderHome() {
        const dj = content.dj || {};
        const w = content.welcome || {};
        const links = content.contact?.links || [];

        return `
            <div class="home-content">
                <h1>${esc(dj.name)}</h1>
                <p class="tagline">${esc(dj.tagline)}</p>
                <div class="bio">${(w.bio || '').split('\n\n').map(p => `<p>${esc(p)}</p>`).join('')}</div>
                <div class="home-links">
                    ${links.slice(0, 4).map(l => `<a href="${esc(l.url)}" target="_blank">${esc(l.label)}</a>`).join('')}
                </div>
            </div>
        `;
    }

    function renderNews() {
        const news = content.news || [];
        if (!news.length) return '<p>No news.</p>';
        return `<ul class="news-list">${news.map(n => `
            <li class="news-item">
                <h3>${n.link_url ? `<a href="${esc(n.link_url)}" target="_blank">${esc(n.title)}</a>` : esc(n.title)}</h3>
                <div class="news-date">${esc(n.date)}</div>
                <p>${esc(n.body)}</p>
            </li>
        `).join('')}</ul>`;
    }

    function renderMusic() {
        const items = content.music || [];
        if (!items.length) return '<p>No music.</p>';
        return `<div class="music-grid">${items.map(renderItem).join('')}</div>`;
    }

    function renderMixes() {
        const items = content.mixes || [];
        if (!items.length) return '<p>No mixes.</p>';
        return `<div class="music-grid">${items.map(renderItem).join('')}</div>`;
    }

    function renderItem(item) {
        const btns = [];
        if (item.link_url) btns.push(`<a href="${esc(item.link_url)}" class="btn" target="_blank">Listen</a>`);
        if (item.download_url) btns.push(`<a href="${esc(item.download_url)}" class="btn" target="_blank">Download</a>`);
        return `
            <div class="music-item">
                <h4>${esc(item.title)}</h4>
                <div class="music-type">${esc(item.type)}</div>
                ${item.description ? `<div class="music-desc">${esc(item.description)}</div>` : ''}
                <div class="music-item-actions">${btns.join('')}</div>
            </div>
        `;
    }

    function renderShows() {
        const shows = content.shows || [];
        if (!shows.length) return '<p>No shows listed.</p>';
        return `
            <table class="shows-list">
                <thead><tr><th>Date</th><th>Event</th><th>Location</th></tr></thead>
                <tbody>${shows.map(s => `
                    <tr>
                        <td>${esc(s.date)}</td>
                        <td>${esc(s.venue)}</td>
                        <td>${esc(s.city)}</td>
                    </tr>
                `).join('')}</tbody>
            </table>
        `;
    }

    function renderPressKit() {
        const pk = content.presskit || {};
        let html = '<div class="presskit-content">';
        html += `<h3>Biography</h3><p>${esc(pk.bio || '')}</p>`;
        if (pk.highlights?.length) {
            html += `<h3>Highlights</h3><ul>${pk.highlights.map(h => `<li>${esc(h)}</li>`).join('')}</ul>`;
        }
        if (pk.downloads?.length) {
            html += `<h3>Links</h3><ul>${pk.downloads.map(d => `<li><a href="${esc(d.url)}" target="_blank">${esc(d.label)}</a></li>`).join('')}</ul>`;
        }
        html += '</div>';
        return html;
    }

    function renderContact() {
        const c = content.contact || {};
        let links = (c.links || []).map(l => `<li><a href="${esc(l.url)}" target="_blank">${esc(l.label)}</a></li>`).join('');
        if (c.email) links += `<li><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></li>`;
        return `
            <div class="contact-content">
                <h3>Links</h3>
                <ul class="contact-links">${links}</ul>
                <div class="contact-form">
                    <h3>Send a Message</h3>
                    <form onsubmit="event.preventDefault();alert('Static site - email directly.');this.reset();">
                        <div class="form-group"><label>Name</label><input required></div>
                        <div class="form-group"><label>Email</label><input type="email" required></div>
                        <div class="form-group"><label>Message</label><textarea required></textarea></div>
                        <button class="btn">Send</button>
                    </form>
                </div>
            </div>
        `;
    }

    // About Dialog
    function initAboutDialog() {
        const dialog = document.getElementById('about-dialog');
        dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.style.display = 'none');
        dialog.addEventListener('click', e => { if (e.target === dialog) dialog.style.display = 'none'; });
        document.addEventListener('keydown', e => { if (e.key === 'Escape') dialog.style.display = 'none'; });
    }

    function showAbout() {
        document.getElementById('about-dialog').style.display = 'flex';
    }

    function esc(s) {
        if (!s) return '';
        const d = document.createElement('div');
        d.textContent = s;
        return d.innerHTML;
    }

    // Mini Player (menu bar)
    function initMiniPlayer() {
        const audio = document.getElementById('menu-audio');
        const btn = document.getElementById('menu-play');
        const meter = document.getElementById('menu-meter');
        if (!audio || !btn || !meter) return;

        audio.preload = 'metadata';
        audio.load();

        let ctx = null;
        let analyser = null;
        let data = null;
        let raf = null;

        function ensureAudioGraph() {
            if (ctx || !window.AudioContext && !window.webkitAudioContext) return;
            try {
                ctx = new (window.AudioContext || window.webkitAudioContext)();
                analyser = ctx.createAnalyser();
                analyser.fftSize = 256;
                data = new Uint8Array(analyser.frequencyBinCount);
                const source = ctx.createMediaElementSource(audio);
                source.connect(analyser);
                analyser.connect(ctx.destination);
            } catch (err) {
                ctx = null;
                analyser = null;
                data = null;
            }
        }

        function renderMeter() {
            if (!analyser || !data) return;
            analyser.getByteFrequencyData(data);
            let sum = 0;
            for (let i = 0; i < data.length; i++) sum += data[i];
            const avg = sum / data.length;
            const bars = Math.max(0, Math.min(10, Math.round((avg / 255) * 10)));
            const barStr = '|'.repeat(bars).padEnd(10, ' ');
            meter.textContent = `[${barStr}]`;
            raf = requestAnimationFrame(renderMeter);
        }

        function stopMeter() {
            if (raf) cancelAnimationFrame(raf);
            raf = null;
            meter.textContent = '[          ]';
        }

        btn.addEventListener('click', async () => {
            ensureAudioGraph();
            if (audio.paused) {
                if (ctx?.state === 'suspended') await ctx.resume();
                try {
                    await audio.play();
                } catch (err) {
                    // Playback failed (likely blocked). Leave button as Play.
                    return;
                }
                btn.textContent = 'Pause';
                renderMeter();
            } else {
                audio.pause();
                btn.textContent = 'Play';
                stopMeter();
            }
        });

        audio.addEventListener('ended', () => {
            btn.textContent = 'Play';
            stopMeter();
        });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
