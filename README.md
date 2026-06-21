# Gaagle - 웹소설 편집 도우미

웹소설 편집 업무를 효율화하기 위해 제작한 원고 분석 도구입니다.

원고를 입력하면 반복 표현, 긴 문장, 금칙어 등을 자동으로 분석하고, 캐릭터 정보를 관리할 수 있습니다. 또한 GPT 편집 프롬프트 생성 기능을 통해 생성형 AI를 활용한 편집 업무를 지원합니다.

## 배포 링크

https://gaagle2-editor.vercel.app

## GitHub

https://github.com/gotopark-star/gaagle2-editor

---

## 프로젝트 소개

웹소설 편집자로 근무하며 반복 표현, 긴 문장, 금칙어 등을 수작업으로 검수하는 과정에서 많은 시간이 소요된다는 문제를 경험했습니다.

특히 작품 분량이 만 자가 넘는 경우 동일한 검수 작업을 반복해야 했고, 인물 정보 관리나 AI 편집 프롬프트 작성에도 추가 시간이 필요했습니다.

이를 개선하기 위해 생성형 AI를 개발 도구로 활용하여 웹 기반 편집 도구를 직접 기획·제작했습니다.

---

## 주요 기능

### 원고 분석

* 반복 단어 자동 추출
* 가독성 개선을 위한 긴 문장 탐지
* 금칙어 검사
* 편집 난이도 분석
* 수정 필요 문장 통합 확인

### 캐릭터 사전

* 등장인물 정보 등록
* 별칭 관리
* 소속 관리
* 캐릭터 검색 기능

### AI 편집 지원

* GPT 편집 프롬프트 생성
* 편집 작업용 프롬프트 복사 기능

### 데이터 저장

* 브라우저 LocalStorage를 활용하여 캐릭터 사전과 설정값을 저장하도록 구현

---

## 화면 예시

### 메인 화면
<img width="2560" height="1400" alt="image" src="https://github.com/user-attachments/assets/8c092e7c-4d3a-4d74-8b4a-a6dc71de64a3" />

### 분석 결과
<img width="912" height="1169" alt="1" src="https://github.com/user-attachments/assets/23c921dd-4628-4ca9-bae8-e2829d298aa9" />

### 캐릭터 사전
<img width="910" height="1150" alt="2" src="https://github.com/user-attachments/assets/a5523fee-d261-403b-8518-646a148cf41b" />

### GPT 편집 프롬프트 생성기
<img width="917" height="555" alt="Gaagle3" src="https://github.com/user-attachments/assets/5a8492ea-53ee-4c66-9f81-9c57adc144c6" />

---

## 개발 환경

- HTML/CSS
- JavaScript
- GitHub
- Vercel
- ChatGPT
- GitHub Copilot(Codex)

---

## 프로젝트에서 담당한 역할

본 프로젝트는 1인 프로젝트로 진행되었습니다.

### 기획

편집 업무 과정에서 반복적으로 수행하던 검수 작업을 분석하고 필요한 기능을 정의

### 기능 구현

* 화면 구성 설계
* 반복 표현, 긴 문장, 금칙어 등을 자동 검출할 수 있도록 분석 기준 설계
* 캐릭터 사전 기능 구현
* 데이터 저장 기능 구현

### AI 활용

* 프롬프트 설계
* 생성형 AI 활용 기능 기획
* AI 기반 편집 프로세스 연구

### 배포

* Git 버전 관리
* GitHub 저장소 운영
* Vercel 배포 및 운영

---

## 프로젝트를 통해 얻은 점

* 생성형 AI를 실무 업무에 적용하는 방법 학습
* 기능 개선 단계별 커밋 및 GitHub 업로드 경험
* Vercel을 활용한 웹 서비스 배포 경험
* 사용자 관점의 UX 개선 경험
* 생성형 AI를 활용한 바이브 코딩 경험

---

## 향후 개선 계획

- 분석 결과 PDF 저장 기능 추가
- 반복 표현 통계 고도화
- 캐릭터 관계도 기능 추가
- 원고 비교 분석 기능 추가
