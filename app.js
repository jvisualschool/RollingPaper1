/* ===================================================
   Rolling Paper 2026 — App Logic
   Vanilla JS · No build step · Fast & lightweight
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ── DOM References ─────────────────────────────
    const paperGrid   = document.getElementById('paperGrid');
    const colorPicker = document.getElementById('colorPicker');
    const emojiPicker = document.getElementById('emojiPicker');
    const submitBtn   = document.getElementById('submitBtn');
    const msgCount    = document.getElementById('msgCount');

    // Modal
    const modalRoot    = document.getElementById('modalRoot');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalEmoji   = document.getElementById('modalEmoji');
    const modalBody    = document.getElementById('modalBody');
    const modalAuthor  = document.getElementById('modalAuthor');
    const modalTime    = document.getElementById('modalTime');
    const modalClose   = document.getElementById('modalClose');
    const modalContent = document.getElementById('modalContent');

    // Splash
    const splashRoot  = document.getElementById('splashRoot');
    const splashOpen  = document.getElementById('splashOpen');
    const splashClose = document.getElementById('splashClose');

    // Toast
    const toast = document.getElementById('toast');

    // ── Config ──────────────────────────────────────
    const colors = [
        '#ffffff', '#fee2e2', '#e0f2fe', '#dcfce7',
        '#fef9c3', '#f3e8ff', '#ffedd5', '#fce7f3',
        '#dbeafe', '#d1fae5'
    ];

    const emojis = [
        '💌', '✨', '🌸', '🌈', '🎉',
        '🍀', '💡', '🧸', '🍯', '🌙',
        '❤️', '🎵', '☀️', '🦋', '🌻'
    ];

    let selectedColor = colors[0];
    let selectedEmoji = emojis[0];
    let allMessages   = [];

    // ── Emoji Picker ────────────────────────────────
    emojis.forEach((emoji, i) => {
        const el = document.createElement('div');
        el.className = `emoji-option${i === 0 ? ' active' : ''}`;
        el.textContent = emoji;
        el.onclick = () => {
            emojiPicker.querySelectorAll('.emoji-option').forEach(e => e.classList.remove('active'));
            el.classList.add('active');
            selectedEmoji = emoji;
        };
        emojiPicker.appendChild(el);
    });

    // ── Color Picker ────────────────────────────────
    colors.forEach((color, i) => {
        const el = document.createElement('div');
        el.className = `color-option${i === 0 ? ' active' : ''}`;
        el.style.backgroundColor = color;
        el.onclick = () => {
            colorPicker.querySelectorAll('.color-option').forEach(e => e.classList.remove('active'));
            el.classList.add('active');
            selectedColor = color;
        };
        colorPicker.appendChild(el);
    });

    // ── Messages ────────────────────────────────────
    async function loadMessages() {
        try {
            const res = await fetch('api.php');
            allMessages = await res.json();
            renderGrid();
        } catch (err) {
            console.error('Failed to load messages:', err);
        }
    }

    function renderGrid() {
        paperGrid.innerHTML = '';
        allMessages.forEach(msg => paperGrid.appendChild(createCard(msg)));
        if (msgCount) {
            msgCount.innerHTML = `📬 총 <strong>${allMessages.length}</strong>개의 메시지`;
        }
    }

    function createCard(msg) {
        const card = document.createElement('div');
        card.className = 'paper-card';
        card.style.backgroundColor = msg.color || '#fff';

        const mode = localStorage.getItem('rp-view-mode') || 'compact';
        let display = msg.content;

        if (mode === 'compact') {
            const first = msg.content.split('\n')[0];
            const max = 25;
            if (first.length > max) {
                display = first.substring(0, max) + '…';
            } else if (msg.content.length > first.length) {
                display = first + '…';
            } else {
                display = first;
            }
        }

        const timeStr = formatTime(msg.created_at);

        card.innerHTML = `
            <div>
                <div class="card-emoji">${msg.emoji || '💌'}</div>
                <div class="content-preview">${escapeHTML(display)}</div>
            </div>
            <div class="card-footer">
                <span class="author">${escapeHTML(msg.nickname)}</span>
                <span class="timestamp">${timeStr}</span>
            </div>
        `;

        card.onclick = () => {
            if (document.body.classList.contains('view-mode-compact')) {
                openModal(msg);
            }
        };

        return card;
    }

    // ── Helpers ──────────────────────────────────────
    function escapeHTML(str) {
        const d = document.createElement('div');
        d.textContent = str;
        return d.innerHTML;
    }

    function formatTime(ts) {
        if (!ts) return '';
        const d = new Date(ts);
        const mm = String(d.getMonth() + 1).padStart(2, '0');
        const dd = String(d.getDate()).padStart(2, '0');
        const hh = String(d.getHours()).padStart(2, '0');
        const mi = String(d.getMinutes()).padStart(2, '0');
        return `${mm}.${dd} ${hh}:${mi}`;
    }

    function showToast(text) {
        toast.textContent = text;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2500);
    }

    // ── Detail Modal ────────────────────────────────
    function openModal(msg) {
        modalEmoji.textContent  = msg.emoji || '💌';
        modalBody.textContent   = msg.content;
        modalAuthor.textContent = msg.nickname;
        modalTime.textContent   = formatTime(msg.created_at);
        modalContent.style.backgroundColor = msg.color || '#fff';
        modalRoot.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modalRoot.classList.remove('active');
        document.body.style.overflow = '';
    }

    modalClose.onclick   = closeModal;
    modalOverlay.onclick = closeModal;

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            if (modalRoot.classList.contains('active')) closeModal();
            if (splashRoot.classList.contains('active') && !splashRoot.classList.contains('fade-out')) {
                closeSplash();
            }
        }
    });

    // ── Splash Modal ────────────────────────────────
    function closeSplash() {
        splashRoot.classList.add('fade-out');
        setTimeout(() => splashRoot.classList.remove('active', 'fade-out'), 450);
    }

    if (splashOpen) {
        splashOpen.onclick = () => {
            splashRoot.classList.remove('fade-out');
            splashRoot.classList.add('active');
        };
    }

    if (splashClose) {
        splashClose.onclick = closeSplash;
    }

    // Show splash on first load
    const hasVisited = sessionStorage.getItem('rp-visited');
    if (!hasVisited) {
        splashRoot.classList.add('active');
        sessionStorage.setItem('rp-visited', '1');
    }

    // ── Submit ──────────────────────────────────────
    submitBtn.onclick = async () => {
        const nickname = document.getElementById('nickname').value.trim();
        const content  = document.getElementById('content').value.trim();

        if (!nickname || !content) {
            showToast('닉네임과 내용을 모두 입력해주세요!');
            return;
        }

        submitBtn.disabled  = true;
        submitBtn.textContent = '보내는 중…';

        try {
            const res = await fetch('api.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    nickname,
                    content,
                    emoji: selectedEmoji,
                    color: selectedColor
                })
            });

            if (res.ok) {
                document.getElementById('nickname').value = '';
                document.getElementById('content').value  = '';
                await loadMessages();
                showToast('💌 메시지가 등록되었습니다!');
                paperGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
                showToast('전송에 실패했습니다.');
            }
        } catch (err) {
            showToast('네트워크 오류가 발생했습니다.');
        } finally {
            submitBtn.disabled  = false;
            submitBtn.textContent = '메시지 남기기 ✉️';
        }
    };

    // ── Theme ───────────────────────────────────────
    window.setTheme = (theme) => {
        document.body.classList.remove('theme-ocean', 'theme-sunset', 'theme-forest');
        if (theme !== 'default') {
            document.body.classList.add(`theme-${theme}`);
        }
        document.querySelectorAll('.theme-group button').forEach(b => b.classList.remove('active'));
        const btn = document.getElementById(`btn-${theme}`);
        if (btn) btn.classList.add('active');
        localStorage.setItem('rp-theme', theme);
    };

    const savedTheme = localStorage.getItem('rp-theme') || 'default';
    setTheme(savedTheme);

    // ── View Mode ───────────────────────────────────
    window.setViewMode = (mode) => {
        document.body.classList.remove('view-mode-compact', 'view-mode-full');
        document.body.classList.add(`view-mode-${mode}`);
        document.querySelectorAll('.view-group button').forEach(b => b.classList.remove('active'));
        const btn = document.getElementById(`btn-${mode}`);
        if (btn) btn.classList.add('active');
        localStorage.setItem('rp-view-mode', mode);
        renderGrid();
    };

    const savedMode = localStorage.getItem('rp-view-mode') || 'compact';
    setViewMode(savedMode);

    // ── Init ────────────────────────────────────────
    loadMessages();
});
