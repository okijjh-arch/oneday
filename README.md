# 하루경제 2.0 PWA

매일 3분씩 경제 개념을 퀴즈로 공부하는 설치형 웹앱입니다.

## 실행

`index.html`을 열어 미리 볼 수 있습니다. 오프라인 기능과 아이폰 홈 화면 설치를 쓰려면 Vercel, GitHub Pages 등의 HTTPS 주소에 이 폴더 **안의 파일들**을 올리세요.

## 특징

- 모바일 우선 화면
- 정답 해설과 핵심 문장
- 기기별 학습 기록 저장
- 설치형 웹앱(PWA) 및 오프라인 캐시

학습 기록은 브라우저의 로컬 저장소에 저장됩니다. 브라우저 데이터를 지우면 기록도 지워집니다.

## 매일 오전 8시 30분 푸시 알림 설정

Vercel Cron은 한국 시간 오전 8시 30분(UTC 전날 23:30)에 `/api/push/morning`을 호출합니다. Vercel 프로젝트에 아래 환경 변수를 넣고 Upstash Redis를 연결해야 합니다.

| 환경 변수 | 용도 |
| --- | --- |
| `VAPID_SUBJECT` | 실제 연락 가능한 주소. 예: `mailto:your-email@example.com` |
| `VAPID_PUBLIC_KEY` | VAPID 공개 키 |
| `VAPID_PRIVATE_KEY` | VAPID 비공개 키 — 코드나 GitHub에 올리지 않음 |
| `CRON_SECRET` | 무작위의 긴 문자열. 예약 실행 API 보호용 |
| `UPSTASH_REDIS_REST_URL` | Upstash Redis 주소 |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash Redis 토큰 |

VAPID 키는 한 번만 생성합니다. 로컬에서 `npx web-push generate-vapid-keys --json`을 실행해 생성하고, 비공개 키는 Vercel 환경 변수에만 보관하세요. 아이폰에서는 홈 화면에 앱을 추가한 뒤 앱 안의 `알림 받기`를 눌러 허용해야 합니다.
