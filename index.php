<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Rolling Paper 2026</title>
    <meta name="description" content="소중한 사람에게 마음을 전하는 롤링페이퍼. 방문자 누구나 따뜻한 메시지를 남길 수 있습니다.">
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" as="style" crossorigin
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css" />
</head>
<body>

<!-- ===== Splash Modal ===== -->
<div class="splash-root" id="splashRoot">
    <div class="splash-content">
        <h1 class="splash-title">ROLLING PAPER 2026</h1>
        <div class="splash-image-container">
            <img src="splash.png" alt="Rolling Paper Splash">
        </div>
        <div class="splash-footer">
            <p class="developer">Developed by. <strong>JINHO JUNG</strong></p>
            <p class="stack">PHP + MySQL + Vanilla JS + AWS LAMP stack</p>
            <button class="splash-btn" id="splashClose">입장하기</button>
        </div>
    </div>
</div>

<!-- ===== Detail Modal ===== -->
<div class="modal-root" id="modalRoot">
    <div class="modal-overlay" id="modalOverlay"></div>
    <div class="modal-content" id="modalContent">
        <div class="modal-emoji" id="modalEmoji"></div>
        <div class="modal-body" id="modalBody"></div>
        <div class="modal-meta">
            <span class="modal-author" id="modalAuthor"></span>
            <span class="modal-time" id="modalTime"></span>
        </div>
        <button class="modal-close" id="modalClose">닫기</button>
    </div>
</div>

<!-- ===== Toast ===== -->
<div class="toast" id="toast"></div>

<!-- ===== Main Content ===== -->
<div class="container">

    <!-- Header -->
    <header>
        <div class="header-title-row">
            <h1>ROLLING PAPER</h1>
            <span class="logo-icon" id="splashOpen" title="앱 정보">📝</span>
        </div>
        <p>소중한 메시지를 남겨주세요</p>

        <div class="header-controls">
            <!-- Theme Selector -->
            <div class="pill-group theme-group">
                <button onclick="setTheme('default')" id="btn-default">기본</button>
                <button onclick="setTheme('ocean')"   id="btn-ocean">바다</button>
                <button onclick="setTheme('sunset')"  id="btn-sunset">석양</button>
                <button onclick="setTheme('forest')"  id="btn-forest">숲</button>
            </div>
            <!-- View Toggle -->
            <div class="pill-group view-group">
                <button onclick="setViewMode('compact')" id="btn-compact">모아보기</button>
                <button onclick="setViewMode('full')"    id="btn-full">펼쳐보기</button>
            </div>
        </div>

        <div class="msg-count" id="msgCount">📬 메시지를 불러오는 중…</div>
    </header>

    <!-- Message Grid -->
    <section class="paper-grid" id="paperGrid">
        <!-- Cards loaded dynamically -->
    </section>

    <!-- Write Form -->
    <section class="message-form">
        <h2 class="form-title">✉️ 메시지 남기기</h2>
        <div class="input-group">
            <input type="text" id="nickname" placeholder="닉네임" maxlength="50">
        </div>
        <div class="input-group">
            <textarea id="content" placeholder="남기고 싶은 말을 적어주세요 (최대 500자)" rows="4" maxlength="500"></textarea>
        </div>

        <p class="picker-label">아이콘 선택</p>
        <div class="emoji-picker" id="emojiPicker"></div>

        <p class="picker-label">카드 색상 선택</p>
        <div class="color-picker" id="colorPicker"></div>

        <button class="submit-btn" id="submitBtn">메시지 남기기 ✉️</button>
    </section>

    <!-- Footer -->
    <footer class="page-footer">
        <p>Rolling Paper 2026 &copy; JINHO JUNG</p>
    </footer>
</div>

<script src="app.js"></script>
</body>
</html>
