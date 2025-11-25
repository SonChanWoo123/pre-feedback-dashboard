# 피드백 관리자 대시보드

피드백 관리 및 모니터링을 위한 관리자 대시보드입니다.

## 기술 스택

- **Next.js 14** - React 프레임워크
- **TypeScript** - 타입 안정성
- **Tailwind CSS** - 스타일링
- **Vercel** - 배포 플랫폼

## 시작하기

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

### 빌드

```bash
npm run build
```

### 프로덕션 실행

```bash
npm start
```

## Vercel 배포

1. [Vercel](https://vercel.com)에 로그인
2. 새 프로젝트 추가
3. GitHub 저장소 연결
4. 자동으로 배포됩니다

또는 Vercel CLI를 사용:

```bash
npm i -g vercel
vercel
```

## 프로젝트 구조

```
.
├── app/              # Next.js App Router
│   ├── layout.tsx   # 루트 레이아웃
│   ├── page.tsx     # 메인 페이지
│   └── globals.css  # 전역 스타일
├── components/       # 재사용 가능한 컴포넌트
├── public/          # 정적 파일
└── package.json     # 의존성 관리
```

## 기능

- 📊 피드백 통계 대시보드
- 📝 피드백 목록 관리
- 🔍 피드백 검색 및 필터링
- ✅ 상태 관리 (대기 중, 처리 중, 완료)

## 라이선스

MIT

