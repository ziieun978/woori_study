# Visual Studio Code

> 코드를 정밀하게 다루고, AI 에이전트와 협업하며, 어디서든 작업을 이어갈 수 있는 오픈소스 코드 에디터

🔗 https://code.visualstudio.com/

## 📌 개요

Visual Studio Code(VS Code)는 직접 코딩하는 것은 물론, AI 에이전트와 협업하고 여러 에이전트를 병렬로 운영할 수 있는 오픈소스 개발 플랫폼입니다.

## ✨ 핵심 기능

- **정밀한 코딩**: 풍부한 언어 지원, 코드 탐색, 통합 디버거로 작성·디버깅·테스트·리팩터링 지원
- **에이전트 협업**: 코드베이스를 이해하는 에이전트와 계획을 세우고 변경 사항을 함께 만들고 검토
- **에이전트 팀 운영**: 여러 에이전트가 병렬로 백로그를 처리하고, Agents 창에서 진행 상황을 한곳에서 관리
- **모델 및 하네스 선택**: Anthropic, OpenAI, Google, Microsoft, 오픈 웨이트 모델 지원 (BYOK 가능), Copilot / Claude / Codex 하네스 중 선택
- **끊김 없는 작업 연속성**: VS Code → GitHub Mobile → Copilot CLI → GitHub.com 순으로 같은 작업을 이어서 진행

## 🛠 커스터마이징

| 항목 | 설명 |
|------|------|
| 언어 | JavaScript, TypeScript, HTML, CSS 기본 지원 / Python, Java, C++ 등은 확장으로 추가 |
| 확장 | Visual Studio Marketplace의 수천 개 확장 (테마, 도구, 연동 등) |
| 환경 | Windows, macOS, Linux, 웹(vscode.dev), 컨테이너, SSH, WSL, Dev Tunnels |

## 🌐 오픈소스

- 로드맵, 이터레이션 계획, 이슈 모두 공개
- 기여자 3,000명 이상
- 머지된 PR 56,000건 이상
- 저장소: https://github.com/microsoft/vscode

## ⚠️ 공지

> **Local 하네스는 deprecated 상태이며 2027년 2월에 제거될 예정입니다.**
> Copilot 하네스로 전환이 필요합니다.

## 📰 최근 블로그

- 2026-12-01: GitHub Copilot 통합 인라인 제안 모델 기술 보고서
- 2026-11-18: Copilot 하네스: 공유 기반 위에 구축하기
- 2026-10-28: VS Code Wrapped: GitHub Universe 2026

## 📥 다운로드

https://code.visualstudio.com/download


# conda 가상환경 가이드

> Anaconda의 핵심 도구 **conda**로 Python 가상환경을 만들고 관리하는 방법

🔗 https://www.anaconda.com/

## 📌 개요

conda는 프로젝트별로 독립된 환경을 만들어 Python 버전과 패키지 충돌을 막아주는 패키지·환경 관리 도구입니다. Python 패키지뿐 아니라 C/C++ 라이브러리, CUDA 같은 비Python 의존성도 함께 관리할 수 있습니다.

> ℹ️ Anaconda 홈페이지 메인 화면에는 가상환경 기능이 자세히 나와 있지 않으며, 아래 내용은 conda에 대한 일반적인 설명입니다. 자세한 정보는 [Documentation](https://www.anaconda.com/docs/main), [Getting Started Guide](https://www.anaconda.com/docs/getting-started)에서 확인할 수 있습니다.

## ✨ 핵심 기능

- **프로젝트별 독립 환경**: 프로젝트마다 Python 버전과 패키지를 따로 관리 (예: A는 Python 3.9 + pandas 1.x, B는 Python 3.12 + pandas 2.x)
- **Python 버전 선택**: 환경 생성 시 Python 버전을 직접 지정 (표준 `venv`는 시스템에 설치된 Python만 사용 가능)
- **비Python 패키지 관리**: C/C++ 라이브러리, CUDA 등 과학 계산·머신러닝용 의존성까지 설치
- **환경 복제와 공유**: `environment.yml`로 내보내 다른 PC에서 동일하게 재현
- **채널 기반 배포**: `defaults`, `conda-forge` 채널에서 미리 빌드된 패키지 설치

## 🚀 자주 쓰는 명령어

### 환경 생성 / 활성화

```bash
# 환경 생성 (Python 버전 지정)
conda create -n myenv python=3.12

# 활성화 / 비활성화
conda activate myenv
conda deactivate
```

### 패키지 설치

```bash
conda install numpy pandas
pip install requests        # conda에 없으면 pip 사용 가능
```

### 환경 관리

```bash
# 환경 목록 확인
conda env list

# 환경 내보내기 / 재현
conda env export > environment.yml
conda env create -f environment.yml

# 환경 삭제
conda remove -n myenv --all
```

## 🧰 도구 선택

| 도구 | 특징 |
|------|------|
| **Anaconda 배포판** | 수백 개 패키지가 미리 설치되어 용량이 크고, Navigator(GUI) 포함 |
| **Miniconda** | conda와 Python만 담은 최소 설치. 가볍고 필요한 것만 설치 |
| **venv / virtualenv** | Python 표준 도구. 가볍지만 Python 패키지만 관리 |

## ⚠️ 참고 사항

### PowerShell 실행 정책 오류

`conda init powershell` 실행 후 프로필 스크립트가 만들어지면 아래와 같은 오류가 나타날 수 있습니다.

```
이 시스템에서 스크립트를 실행할 수 없으므로 ...\profile.ps1 파일을 로드할 수 없습니다.
```

**해결 방법 1**: 현재 사용자에게만 실행 정책 변경

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

**해결 방법 2**: PowerShell 대신 **Anaconda Prompt** 사용

### 라이선스

기업이나 단체에서 사용하는 경우 상업적 이용 조건이 있을 수 있으니 [Pricing & Plans](https://www.anaconda.com/pricing)에서 확인하세요.

## 📥 설치

https://www.anaconda.com/download