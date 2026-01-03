<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# HWP 수식 변환기 (MATHIL)

HWP/HWPX 파일의 일반 텍스트를 아래한글 수식편집기 객체로 자동 변환하는 도구

## 📋 프로젝트 개요

이 프로젝트는 아래한글 문서에서 x, y, 숫자 등의 수식 표현을 자동으로 감지하여 아래한글 수식편집기 형식으로 일괄 변환합니다.

**변환 예시:**
- `x^2 + y^2 = r^2` → [수식 객체] x² + y² = r²
- `v = d/t` → [수식 객체] v = d/t
- `sqrt(x+y)` → [수식 객체] √(x+y)

## 🚀 빠른 시작

### 1. Jupyter Notebook으로 시작 (권장)

```bash
# Python 가상환경 생성
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# 의존성 설치
pip install -r backend/requirements.txt

# Jupyter Notebook 실행
cd backend/notebooks
jupyter notebook
```

노트북을 순서대로 실행:
1. `01_hwp_structure_analysis.ipynb` - HWP 파일 구조 분석
2. `02_text_extraction.ipynb` - 텍스트 추출
3. `03_formula_pattern_detection.ipynb` - 수식 패턴 감지
4. `04_mathml_generation.ipynb` - MathML 생성 (예정)
5. `05_hwp_equation_insertion.ipynb` - HWP 수식 삽입 (예정)

### 2. React 앱 실행 (프론트엔드)

**Prerequisites:** Node.js

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

AI Studio 앱: https://ai.studio/apps/drive/1T_Z1BrRx28bH5iosT1zVvvffJ-9KoI3F

## 📁 프로젝트 구조

```
MATHIL/
├── backend/                    # Python 백엔드
│   ├── notebooks/             # Jupyter 개발 환경 ⭐
│   ├── src/                   # Python 모듈
│   │   ├── parsers/          # HWP/HWPX 파서
│   │   ├── detectors/        # 수식 패턴 감지
│   │   └── converters/       # LaTeX/MathML 변환
│   ├── tests/                 # 테스트 파일
│   └── requirements.txt       # Python 의존성
│
├── components/                 # React 컴포넌트
├── services/                   # 서비스 로직
├── App.tsx                     # 메인 앱
└── PROJECT_PLAN.md            # 상세 프로젝트 계획 📖
```

## 🎯 주요 기능

- ✅ **자동 패턴 감지**: 변수, 지수, 분수, 근호 등 다양한 수식 패턴 인식
- ✅ **일괄 변환**: 문서 전체의 수식을 한번에 변환
- 🚧 **미리보기**: 변환 전/후 비교 (개발 중)
- 🚧 **선택적 변환**: 수동으로 검토 후 변환 (개발 중)
- 🚧 **HWPX 지원**: Open XML 기반 HWPX 우선 지원 (개발 중)

## 📚 문서

- [프로젝트 계획서](PROJECT_PLAN.md) - 전체 개발 계획 및 기술 스택
- [백엔드 README](backend/README.md) - Python 백엔드 사용법
- [노트북 가이드](backend/notebooks/README.md) - Jupyter Notebook 사용법

## 🛠️ 개발 현황

- [x] 프로젝트 구조 생성
- [x] Jupyter Notebook 환경 구축
- [x] HWP 파일 구조 분석 노트북
- [x] 텍스트 추출 노트북
- [x] 수식 패턴 감지 노트북
- [ ] MathML 생성 로직
- [ ] HWP 수식 삽입 기능
- [ ] CLI 도구
- [ ] 웹 UI 통합

## 🤝 기여하기

1. 테스트용 HWP 파일을 `backend/tests/sample_files/`에 추가
2. 새로운 수식 패턴을 `03_formula_pattern_detection.ipynb`에 추가
3. 버그 리포트 및 기능 제안은 Issues에 등록

## 📄 라이선스

MIT License

---

**참고**: 이 프로젝트는 Jupyter Notebook을 활용한 프로토타입 개발 방식을 사용합니다. 단계별로 실험하고 검증하면서 최종 제품을 만들어갑니다.
