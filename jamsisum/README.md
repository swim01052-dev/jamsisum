# 🏝️ 잠시섬 — 배포 가이드

## 30분 안에 배포하기

### 1단계: GitHub에 올리기 (5분)

1. [github.com](https://github.com) 회원가입 → 새 저장소(Repository) 만들기
2. 이름: `jamsisum` / 공개(Public) 선택
3. 이 폴더 전체를 업로드하거나, 아래 명령어 실행:

```bash
git init
git add .
git commit -m "잠시섬 첫 배포"
git remote add origin https://github.com/YOUR_ID/jamsisum.git
git push -u origin main
```

---

### 2단계: Supabase 설정 (10분)

1. [supabase.com](https://supabase.com) 회원가입
2. "New Project" → 이름: `jamsisum`, 비밀번호 기억해두기
3. 프로젝트 생성 후 **SQL Editor** 탭 클릭
4. `supabase-setup.sql` 파일 내용 전체 붙여넣기 → **Run**
5. **Settings > API** 탭에서 두 가지 복사:
   - `Project URL` → REACT_APP_SUPABASE_URL
   - `anon public` key → REACT_APP_SUPABASE_ANON_KEY

---

### 3단계: Vercel 배포 (5분)

1. [vercel.com](https://vercel.com) 회원가입 (GitHub으로 로그인)
2. "Add New Project" → GitHub 저장소 `jamsisum` 선택
3. **Environment Variables** 섹션에 추가:
   - `REACT_APP_SUPABASE_URL` = (2단계에서 복사한 URL)
   - `REACT_APP_SUPABASE_ANON_KEY` = (2단계에서 복사한 key)
4. Deploy 클릭!

완료되면 `jamsisum.vercel.app` 같은 URL이 생성됩니다.

---

### 초대 문자 보내는 법

```
안녕하세요! 잠시섬에 오신 것을 환영해요 🏝️
방문객 전용 소통방에 놀러오세요:

👉 https://jamsisum.vercel.app?invite=JAMSI-05

링크를 누르면 바로 입장됩니다 🌊
```

---

### 초대코드 변경하는 법 (매달)

`src/App.js` 파일 상단의 이 줄을 수정하세요:
```js
const VALID_CODES = ['JAMSI-05', 'JAMSI05', 'jamsi05', 'jamsi-05']
```
→ 새 코드로 바꾸고 GitHub에 push하면 자동으로 배포됩니다.

---

### 문제 해결

| 문제 | 해결책 |
|------|--------|
| 채팅이 안 올라와요 | Supabase SQL을 다시 실행해보세요 |
| 아바타가 안 나타나요 | visitors 테이블 정책 확인 |
| URL을 못 찾겠어요 | Vercel 대시보드 > Domains 탭 |
