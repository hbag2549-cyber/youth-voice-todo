# 청년의 목소리 + 할 일 관리 (Youth Voice + Todo)

통합 플랫폼으로 커뮤니티 기능과 개인 할 일 관리를 한 곳에서 할 수 있습니다.

## ✨ 주요 기능

### 📋 할 일 관리 (Todo)
- ✅ 할 일 추가/수정/삭제
- 📱 Local Storage로 오프라인 작동
- 🎯 우선순위 설정 (높음, 중간, 낮음)
- 📅 기한 설정
- 🏷️ 태그 기능
- 📊 대시보드 통계

### 👥 커뮤니티
- 📝 게시물 작성
- 💬 댓글 기능
- ❤️ 좋아요
- 🚨 신고 시스템
- 📁 카테고리 분류

### 🛡️ 보안 & 관리
- 🔐 JWT 인증
- 👤 역할 기반 접근
- 📊 관리자 대시보드
- 🚨 신고 관리 (관리자만)
- 📝 감시 로그

## 🛠️ 기술 스택

**Frontend:**
- React 18
- Tailwind CSS
- React Router v6
- Axios

**Backend:**
- Node.js + Express
- MongoDB
- JWT
- bcryptjs

## 📦 설치

### 1. 저장소 클론
```bash
git clone https://github.com/hbag2549-cyber/youth-voice-todo.git
cd youth-voice-todo
```

### 2. 백엔드 설정
```bash
npm install
cp .env.example .env
# .env 파일 수정
npm run dev
```

### 3. 프론트엔드 설정
```bash
cd client
npm install
npm start
```

## 🚀 배포

### Heroku
```bash
heroku login
heroku create your-app-name
git push heroku main
```

### Vercel (Frontend)
```bash
npm install -g vercel
vercel
```

## 📱 API 문서

### 인증
- `POST /api/v1/auth/register` - 회원가입
- `POST /api/v1/auth/login` - 로그인

### 할 일
- `GET /api/v1/todos` - 모든 할 일 조회
- `POST /api/v1/todos` - 할 일 생성
- `PUT /api/v1/todos/:id` - 할 일 수정
- `DELETE /api/v1/todos/:id` - 할 일 삭제

### 커뮤니티
- `GET /api/v1/posts` - 게시물 조회
- `POST /api/v1/posts` - 게시물 작성
- `POST /api/v1/comments` - 댓글 작성
- `POST /api/v1/likes` - 좋아요

### 신고
- `POST /api/v1/reports` - 신고 접수
- `GET /api/v1/reports` - 신고 목록 (관리자만)
- `PUT /api/v1/reports/:id/review` - 신고 검토 (관리자만)

## 🔐 보안

✅ JWT 토큰 인증  
✅ 비밀번호 해싱 (bcryptjs)  
✅ CORS 설정  
✅ Rate Limiting  
✅ 입력값 검증  
✅ NoSQL Injection 방지  
✅ 감시 로그  

## 📝 라이선스

MIT License

---

**개발자**: hbag2549-cyber  
**생성일**: 2026-06-14
