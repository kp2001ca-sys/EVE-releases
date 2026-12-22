import { initEveOrb } from './orb.js';

const RELEASES_API = 'https://api.github.com/repos/kp2001ca-sys/EVE-releases/releases/latest';
const FALLBACK_RELEASE_URL = 'https://github.com/kp2001ca-sys/EVE-releases/releases/latest';

// Complete 57-tool catalog grouped by domain
const TOOLS = [
  // Screen & Pointer (12)
  { name: 'capture_screen', cat: 'screen', desc: '2560px screenshot with Set-of-Marks [#1..#N] badges and OCR' },
  { name: 'inspect_screen', cat: 'screen', desc: 'Deep screen scan: OCR lines, UI controls, and all open windows' },
  { name: 'annotate_screen', cat: 'screen', desc: 'Live click-through box + smart curved arrow highlights' },
  { name: 'find_ui_element', cat: 'screen', desc: 'Win32 & Chromium/Electron UI Automation element lookup' },
  { name: 'get_screen_info', cat: 'screen', desc: 'Multi-monitor bounds, DPI scale factors, cursor & orb anchor' },
  { name: 'pointer', cat: 'screen', desc: 'Independent tethered knot click, double-click, drag, scroll' },
  { name: 'edit_control', cat: 'screen', desc: 'Copy, cut, paste, select all, undo, redo, save with badge' },
  { name: 'type_text', cat: 'screen', desc: 'Type text directly into the focused window' },
  { name: 'press_key', cat: 'screen', desc: 'Press any key or hotkey combo (e.g. alt+tab, ctrl+shift+esc)' },
  { name: 'window_control', cat: 'screen', desc: 'Focus, minimize, maximize, tile, tow, resize, close windows' },
  { name: 'media_control', cat: 'screen', desc: 'Play/pause, next, previous, mute, exact volume 0–100%' },
  { name: 'read_clipboard', cat: 'screen', desc: 'Read Windows clipboard text for instant summarization' },
  { name: 'write_clipboard', cat: 'screen', desc: 'Write text directly to the Windows clipboard' },

  // Files & Folders (11)
  { name: 'search_files', cat: 'files', desc: 'Search across all Windows drives (C:\\, D:\\...) by filename' },
  { name: 'list_folder', cat: 'files', desc: 'List files and directories in any allowed folder' },
  { name: 'open_path', cat: 'files', desc: 'Open a file, folder, executable, or ms-settings: URI' },
  { name: 'reveal_in_explorer', cat: 'files', desc: 'Highlight a file or folder in Windows File Explorer' },
  { name: 'read_file', cat: 'files', desc: 'Read text file contents before editing or summarizing' },
  { name: 'write_file', cat: 'files', desc: 'Create a new file or overwrite (approval-gated)' },
  { name: 'edit_file', cat: 'files', desc: 'Exact find-and-replace inside text files (approval-gated)' },
  { name: 'copy_path', cat: 'files', desc: 'Copy files or folders to a target path' },
  { name: 'move_path', cat: 'files', desc: 'Move or rename files/folders (approval-gated)' },
  { name: 'delete_path', cat: 'files', desc: 'Send to Recycle Bin safely (always approval-gated)' },
  { name: 'create_folder', cat: 'files', desc: 'Create nested directories on demand' },

  // Apps & Web (5)
  { name: 'find_and_launch_app', cat: 'apps', desc: 'Launch any Start Menu, desktop, or Microsoft Store app' },
  { name: 'launch_app', cat: 'apps', desc: 'Launch pinned HUD apps by ID' },
  { name: 'list_apps', cat: 'apps', desc: 'List all pinned HUD apps' },
  { name: 'open_website', cat: 'apps', desc: 'Open sites in Chrome, Edge, or Firefox directly' },
  { name: 'web_search', cat: 'apps', desc: 'Live web search with DuckDuckGo Lite + Wikipedia fallback' },
  { name: 'play_youtube', cat: 'apps', desc: 'Search YouTube and launch the top matching video directly' },

  // Email, Calendar & Timers (15)
  { name: 'check_emails', cat: 'productivity', desc: 'Search & summarize Gmail Inbox/All Mail without marking read' },
  { name: 'read_email', cat: 'productivity', desc: 'Read full plain-text email by sender, date, or keyword' },
  { name: 'mark_email_read', cat: 'productivity', desc: 'Mark single, matching, or all unread emails as read' },
  { name: 'add_calendar_event', cat: 'productivity', desc: 'Add persistent local calendar events with reminders' },
  { name: 'get_schedule', cat: 'productivity', desc: 'Combine local schedule with synced Google/Outlook ICS' },
  { name: 'remove_calendar_event', cat: 'productivity', desc: 'Remove a local calendar event by keyword' },
  { name: 'get_daily_briefing', cat: 'productivity', desc: 'Today’s calendar, active reminders, and emails in one call' },
  { name: 'set_reminder', cat: 'productivity', desc: 'Persistent disk-backed reminders that survive reboots' },
  { name: 'list_reminders', cat: 'productivity', desc: 'List upcoming and overdue reminders' },
  { name: 'complete_reminder', cat: 'productivity', desc: 'Mark a reminder completed' },
  { name: 'snooze_reminder', cat: 'productivity', desc: 'Snooze an active reminder by N minutes' },
  { name: 'delete_reminder', cat: 'productivity', desc: 'Delete a saved reminder' },
  { name: 'set_timer', cat: 'productivity', desc: 'Spoken countdown timer with audio chime' },
  { name: 'list_timers', cat: 'productivity', desc: 'Show active timers and remaining duration' },
  { name: 'cancel_timer', cat: 'productivity', desc: 'Cancel one or all running timers' },

  // Memory, Instructions & Routines (10)
  { name: 'save_memory', cat: 'memory', desc: 'Persist personal, work, project, and preference facts' },
  { name: 'search_memory', cat: 'memory', desc: 'Search permanent long-term memory by keyword or category' },
  { name: 'forget_memory', cat: 'memory', desc: 'Delete outdated facts from long-term memory' },
  { name: 'save_instruction', cat: 'memory', desc: 'Store permanent standing rules remembered across restarts' },
  { name: 'list_instructions', cat: 'memory', desc: 'List all active standing instructions' },
  { name: 'remove_instruction', cat: 'memory', desc: 'Remove a standing instruction' },
  { name: 'run_routine', cat: 'memory', desc: 'Run multi-step voice macros (work, focus, chill, custom)' },
  { name: 'save_routine', cat: 'memory', desc: 'Create and save custom multi-step routines' },
  { name: 'list_routines', cat: 'memory', desc: 'List built-in and custom routines' },
  { name: 'delete_routine', cat: 'memory', desc: 'Delete a custom routine' },

  // AI & Media (2)
  { name: 'switch_ai_provider', cat: 'ai', desc: 'Switch between Cloud Gemini and Local Ollama by voice' },
  { name: 'generate_image', cat: 'ai', desc: 'Background image gen (Cloudflare FLUX, AI Horde, HF Space)' },
];

// 1. Initialize Three.js Hero Orb
const orbCanvas = document.getElementById('eve-orb-canvas');
const orb = initEveOrb(orbCanvas);

document.querySelectorAll('[data-orb-mode]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-orb-mode]').forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    orb.setMode(btn.dataset.orbMode);
  });
});

// 2. Hydrate live GitHub Release download CTA
async function hydrateLatestRelease() {
  const versionEls = document.querySelectorAll('[data-release-version]');
  const downloadBtns = document.querySelectorAll('[data-download-btn]');
  try {
    const res = await fetch(RELEASES_API, { headers: { Accept: 'application/vnd.github+json' } });
    if (!res.ok) return;
    const data = await res.json();
    const tag = data.tag_name || 'v1.2.9';
    const exe = (data.assets || []).find((a) => /\.exe$/i.test(a.name));
    const url = exe ? exe.browser_download_url : data.html_url || FALLBACK_RELEASE_URL;
    const sizeMb = exe && exe.size ? ` · ${Math.round(exe.size / 1024 / 1024)} MB` : '';

    versionEls.forEach((el) => {
      el.textContent = `${tag} · Windows 10/11 x64${sizeMb}`;
    });
    downloadBtns.forEach((btn) => {
      btn.setAttribute('href', url);
    });
  } catch {
    // Graceful fallback already in HTML
  }
}
hydrateLatestRelease();

// 3. Render & filter 57-Tool Explorer
const toolGrid = document.getElementById('tool-grid');
const toolCountEl = document.getElementById('tool-count');

function renderTools(category = 'all') {
  if (!toolGrid) return;
  const list = category === 'all' ? TOOLS : TOOLS.filter((t) => t.cat === category);
  if (toolCountEl) toolCountEl.textContent = `${list.length} tools`;
  toolGrid.innerHTML = list
    .map(
      (t) => `
      <div class="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 hover:border-cyan-400/40 transition-colors">
        <div class="mono text-xs text-cyan-300 font-medium">${t.name}</div>
        <p class="mt-1 text-xs text-zinc-400 leading-relaxed">${t.desc}</p>
      </div>`
    )
    .join('');
}
renderTools('all');

document.querySelectorAll('[data-tool-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-tool-filter]').forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    renderTools(btn.dataset.toolFilter);
  });
});

// 4. Copy MCP JSON snippet
const copyMcpBtn = document.getElementById('copy-mcp-btn');
const mcpCode = document.getElementById('mcp-json-code');
if (copyMcpBtn && mcpCode) {
  copyMcpBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(mcpCode.textContent.trim());
      copyMcpBtn.textContent = 'Copied';
      setTimeout(() => {
        copyMcpBtn.textContent = 'Copy JSON';
      }, 1800);
    } catch {
      copyMcpBtn.textContent = 'Select & Copy';
    }
  });
}

// 5. Mode Switcher helper (works both via ScrollTrigger and direct click)
const modeSteps = Array.from(document.querySelectorAll('.mode-step'));
const mockLayers = Array.from(document.querySelectorAll('.mock-layer'));

function activateMode(index) {
  modeSteps.forEach((s, i) => s.classList.toggle('is-active', i === index));
  mockLayers.forEach((l, i) => l.classList.toggle('is-active', i === index));
}

modeSteps.forEach((step, idx) => {
  step.addEventListener('click', () => activateMode(idx));
});

// 6. GSAP ScrollTrigger animations
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (window.gsap && window.ScrollTrigger && !reducedMotion) {
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);

  // Hero entrance
  gsap.from('.hero-reveal', {
    y: 26,
    opacity: 0,
    duration: 0.9,
    stagger: 0.1,
    ease: 'power3.out',
  });

  // Generic section reveals
  gsap.utils.toArray('.reveal-up').forEach((el) => {
    gsap.from(el, {
      y: 32,
      opacity: 0,
      duration: 0.75,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 84%',
        once: true,
      },
    });
  });

  // Desktop-only pinned spatial modes chapter
  ScrollTrigger.matchMedia({
    '(min-width: 1024px)': function () {
      const pinSection = document.getElementById('modes-pin');
      if (pinSection) {
        ScrollTrigger.create({
          trigger: pinSection,
          start: 'top top+=72',
          end: '+=1600',
          pin: true,
          scrub: 0.4,
          onUpdate: (self) => {
            const idx = Math.min(3, Math.floor(self.progress * 4));
            activateMode(idx);
          },
        });
      }
    },
  });

  // Pointer rope animation on scroll
  const pointerDemo = document.querySelector('.pointer-demo');
  if (pointerDemo) {
    ScrollTrigger.create({
      trigger: pointerDemo,
      start: 'top 75%',
      onEnter: () => pointerDemo.classList.add('is-visible'),
    });
  }
} else {
  const pointerDemo = document.querySelector('.pointer-demo');
  if (pointerDemo) pointerDemo.classList.add('is-visible');
}
