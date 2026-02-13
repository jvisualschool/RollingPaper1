# 📝 Rolling Paper 2026

> 웹사이트에 방문한 사람들이 자유롭게 메시지를 남길 수 있는 롤링페이퍼 앱

## ✨ 주요 기능

| 기능 | 설명 |
|------|------|
| **모아보기** | 카드 모자이크 그리드 — 클릭으로 상세 모달 |
| **펼쳐보기** | 전체 내용이 보이는 넓은 레이아웃 |
| **테마 선택** | 기본 · 바다 · 석양 · 숲 (4종 테마) |
| **이모지 & 색상** | 카드별 아이콘과 배경색 커스터마이징 |
| **스플래시** | 첫 방문 시 앱 소개 모달 |
| **토스트 알림** | 메시지 등록/에러 시 하단 알림 |

## 🛠 기술 스택

| 레이어 | 기술 |
|--------|------|
| **프론트엔드** | HTML + Vanilla CSS + Vanilla JS |
| **백엔드** | PHP (PDO) |
| **데이터베이스** | MySQL (utf8mb4) |
| **배포** | AWS LAMP 스택 (SSH/SCP) |

## 📁 프로젝트 구조

```
RPAPER1/
├── index.php        # 메인 페이지 (HTML)
├── style.css        # 디자인 시스템 (CSS)
├── app.js           # 앱 로직 (JavaScript)
├── api.php          # REST API (GET/POST/DELETE)
├── db.php           # DB 연결 (PDO)
├── db.config.php    # DB 설정 (Git 제외)
├── schema.sql       # 테이블 생성 SQL
├── seed.php         # 샘플 데이터 삽입
├── splash.png       # 스플래시 이미지
├── .gitignore
└── README.md
```

## 🚀 배포 방법

### 1. SSH 접속
```bash
ssh -i <KEY_PATH> bitnami@<SERVER_IP>
```

### 2. DB 생성
```bash
mysql -u root -p < schema.sql
```

### 3. 파일 업로드
```bash
scp -i <KEY_PATH> -r ./* bitnami@<SERVER_IP>:/home/bitnami/htdocs/RPAPER1/
```

### 4. (선택) 샘플 데이터 삽입
```bash
php seed.php
```

---

**Developed by JINHO JUNG** · Rolling Paper 2026 © 
