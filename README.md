# Strength Log for iOS

아이폰용 운동·PR·공복 체중·식단·회복 기록 시스템입니다.

**배포 버전:** Strength Log v1.6.5 / Log Sync v1.4

## 테스트 환경 및 호환성

| 구성 요소 | 버전 | 검증 상태 |
|---|---|---|
| Strength Log | v1.6.5 | 개발자 아이폰 정상 작동 확인 |
| Log Sync | v1.2 | 개발자 아이폰 정상 작동 확인 (이전 버전) |
| Log Sync | v1.4 | 현재 배포 버전, 코드 테스트 완료, 실제 기기 통합 검증 미완료 |
| iOS | 확인 중 | 최소 지원 버전 미검증 |
| Scriptable | 확인 중 | 최소 지원 버전 미검증 |

설치 오류가 발생하면 iOS 버전, Scriptable 버전, 오류 메시지 및 실패한 설치 단계를 확인하세요.

## 처음 설치하기

아이폰 Safari에서 이 페이지를 열고 순서대로 진행하세요. GitHub 계정은 필요 없습니다.

### 1. Scriptable 설치
[App Store에서 Scriptable 설치](https://apps.apple.com/app/scriptable/id1405459188)

### 2. 두 스크립트 설치
| 코드 | Scriptable에서 지정할 이름 |
|---|---|
| [StrengthLog.js 원본 코드](https://raw.githubusercontent.com/Yaesol/strength-log-release/main/StrengthLog.js) | Strength Log |
| [LogSync.js 원본 코드](https://raw.githubusercontent.com/Yaesol/strength-log-release/main/LogSync.js) | Log Sync |

각 링크를 열고 코드 전체를 복사하세요. Scriptable에서 +를 눌러 새 스크립트를 만들고 붙여넣은 뒤 이름을 표와 동일하게 지정하세요. Strength Log를 먼저 실행하여 빈 데이터베이스를 생성하세요. Log Sync는 기록 JSON을 복사한 후 실행합니다.

### 3. 단축어 및 홈 화면 설정
[단축어 설치 가이드](Shortcuts-Setup.md)를 따라 Strength, Log Sync, 로그 기록 단축어를 구성하세요. 홈 화면 아이콘과 Siri는 선택 사항이며 Scriptable에서 직접 실행해도 됩니다. 아래 iCloud 링크를 아이폰에서 열어 단축어를 추가하세요. 연결된 Scriptable 스크립트를 확인하고 홈 화면에 추가하세요. Siri 로그 기록은 아직 수동 설정입니다.

| 단축어 설치 | 연결 스크립트 |
|---|---|
| [Strength 설치](https://www.icloud.com/shortcuts/2933f7b40002419aace9b0b2e7ae1d63) | Strength Log |
| [Log Sync 설치](https://www.icloud.com/shortcuts/d55b348e63cc456286df9d7b4e411130) | Log Sync |

### 4. ChatGPT 설정
[ChatGPT 초기 설정 프롬프트](ChatGPT-Prompt.md)의 본문을 새 ChatGPT 대화에 복사하세요. 본인의 운동 목표와 기록을 전달하고 생성된 JSON만 복사한 후 Log Sync를 실행하여 저장을 확인하세요.

### 5. 최초 동작 확인
[사용 및 문제 해결 가이드](User-Guide.md)를 따라 본인의 실제 기록 하나를 입력하고 확인하세요.

## 데이터 및 업데이트
기록은 각 기기의 Scriptable 로컬 DB strength-log-v1.json에 저장됩니다. 앱 자체는 서버/API 키가 필요 없으며 ChatGPT는 별도 서비스입니다. 설정에서 백업하고 업데이트 시 기존 스크립트 이름을 유지하며 코드만 교체하세요. 복원은 기존 데이터를 교체합니다. 개인 DB 및 백업은 GitHub에 올리지 마세요.

[프로토콜](PROTOCOL.md) · [Siri 상세 설정](Siri-Setup.md) · [변경 이력](CHANGELOG.md)

신규 기기 설치 및 Siri 통합 테스트는 아직 완료되지 않았습니다.
