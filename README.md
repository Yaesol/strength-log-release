# Strength Log for iOS

아이폰용 운동·PR·체중·식단·회복 기록 시스템입니다.

배포 버전: Strength Log v1.6.5 / Log Sync v1.4

## 설치
1. [Scriptable](https://apps.apple.com/app/scriptable/id1405459188) 설치.
2. Safari에서 [StrengthLog.js](StrengthLog.js)를 열고 Raw 버튼으로 전체 코드 복사.
3. Scriptable에서 새 스크립트를 만들고 붙여넣기. 이름은 **Strength Log**. 최초 실행하여 DB 생성.
4. [LogSync.js](LogSync.js)도 같은 방식으로 설치. 이름은 **Log Sync**.
5. [ChatGPT 초기 설정](ChatGPT-Prompt.md)을 새 대화에 복사. 기록을 전달하고 생성된 JSON을 복사한 뒤 Log Sync 실행 및 저장 확인. Strength Log를 다시 열어 확인.

[Siri 설정](Siri-Setup.md)은 선택 사항입니다. 단축어의 Scriptable Run Script 동작으로 홈 화면 아이콘도 추가할 수 있습니다.

## 데이터 및 업데이트
기록은 각 기기의 Scriptable 로컬 DB strength-log-v1.json에 저장됩니다. 앱 자체는 서버/API 키가 필요 없으며 ChatGPT는 별도 서비스입니다. 설정에서 백업하고, 업데이트 시 스크립트 이름을 유지하며 코드만 교체하세요. 복원은 기존 데이터를 교체합니다. 개인 DB 및 백업은 GitHub에 올리지 마세요.

[프로토콜](PROTOCOL.md) · [변경 이력](CHANGELOG.md)

신규 기기 설치 및 Siri 통합 테스트는 아직 완료되지 않았습니다.
