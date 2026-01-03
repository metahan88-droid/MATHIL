# HWP 수식편집기 자동 변환 프로젝트

## 📋 개요

HWP/HWPX 파일에서 일반 텍스트로 작성된 수식 표현(x, y, x^2, sqrt(x) 등)을 자동으로 감지하여 아래한글 수식편집기 객체로 변환하는 도구

## 🎯 주요 기능

1. **텍스트 패턴 감지**
   - 변수: x, y, z, a, b, c
   - 지수: x^2, y^3
   - 분수: x/y, (a+b)/c
   - 근호: sqrt(x), √x
   - 그리스 문자: alpha, beta, theta
   - 수학 기호: ±, ×, ÷, ≤, ≥

2. **일괄 변환**
   - 전체 문서 스캔
   - 패턴 매칭된 텍스트 추출
   - HWP 수식 객체 생성
   - 원본 텍스트 치환

3. **미리보기 및 검증**
   - 변환 전/후 비교
   - 수동 편집 옵션
   - 선택적 변환

## 🛠️ 기술 스택

### Backend (Python + Jupyter Notebook)

```
필수 라이브러리:
- pyhwp / olefile        # HWP 파일 파싱
- python-hwp             # HWP 구조 분석
- zipfile                # HWPX 처리 (ZIP 기반)
- lxml / xml.etree       # XML 파싱 (HWPX)
- regex / re             # 패턴 매칭
- sympy                  # 수식 파싱 및 검증
- pillow                 # 수식 이미지 생성 (옵션)
```

### HWP 수식 객체 생성 방법

**옵션 1: MathML 방식** (HWPX에 적합)
- MathML 생성 → HWPX 내 XML에 삽입

**옵션 2: OLE 객체 방식** (HWP 5.0 이하)
- 아래한글 Automation API 사용
- COM 객체를 통한 수식 삽입

**옵션 3: 하이브리드**
- 텍스트 → LaTeX → MathML → HWP 수식

## 📁 프로젝트 구조

```
MATHIL/
├── backend/
│   ├── notebooks/                      # Jupyter 개발 환경
│   │   ├── 01_hwp_structure_analysis.ipynb
│   │   ├── 02_text_extraction.ipynb
│   │   ├── 03_formula_pattern_detection.ipynb
│   │   ├── 04_mathml_generation.ipynb
│   │   ├── 05_hwp_equation_insertion.ipynb
│   │   └── 06_full_pipeline_test.ipynb
│   │
│   ├── src/
│   │   ├── parsers/
│   │   │   ├── __init__.py
│   │   │   ├── hwp_parser.py          # HWP 5.0 파서
│   │   │   └── hwpx_parser.py         # HWPX 파서
│   │   │
│   │   ├── detectors/
│   │   │   ├── __init__.py
│   │   │   ├── pattern_matcher.py     # 수식 패턴 감지
│   │   │   └── formula_rules.py       # 변환 규칙 정의
│   │   │
│   │   ├── converters/
│   │   │   ├── __init__.py
│   │   │   ├── text_to_latex.py       # 텍스트 → LaTeX
│   │   │   ├── latex_to_mathml.py     # LaTeX → MathML
│   │   │   └── mathml_to_hwp.py       # MathML → HWP 객체
│   │   │
│   │   └── utils/
│   │       ├── __init__.py
│   │       └── hwp_writer.py          # HWP 파일 쓰기
│   │
│   ├── tests/
│   │   └── sample_files/              # 테스트용 HWP 파일
│   │
│   ├── requirements.txt
│   └── README.md
│
└── frontend/                          # 나중에 웹 UI 추가 (옵션)
    └── (기존 React 앱)
```

## 🔄 개발 단계

### Phase 1: 조사 및 분석 (Jupyter Notebook)

**Week 1-2: HWP 파일 구조 분석**

```python
# 01_hwp_structure_analysis.ipynb
- HWP 5.0 파일 포맷 분석 (OLE Compound)
- HWPX 파일 포맷 분석 (Open XML)
- 수식 객체 저장 방식 조사
- MathML 구조 파악
```

**Week 2-3: 텍스트 추출 및 패턴 분석**

```python
# 02_text_extraction.ipynb
- 문단별 텍스트 추출
- 수식 후보 패턴 수집
- 정규표현식 테스트

# 03_formula_pattern_detection.ipynb
- 변수 패턴: [a-zA-Z]
- 지수 패턴: x^n, x²
- 분수 패턴: a/b, (a+b)/c
- 근호 패턴: sqrt(...), ∛
- 복합 패턴: (x+y)^2/z
```

### Phase 2: 변환 로직 개발 (Jupyter Notebook)

**Week 3-4: LaTeX 변환**

```python
# 04_mathml_generation.ipynb

변환 예시:
"x^2 + y = 5"        → "$x^2 + y = 5$"
"sqrt(x+y)"          → "$\sqrt{x+y}$"
"(a+b)/c"            → "$\frac{a+b}{c}$"
"alpha × beta"       → "$\alpha \times \beta$"
```

**Week 4-5: MathML 생성**

```python
# LaTeX → MathML 변환
from latex2mathml import converter

latex = r"$\frac{x^2 + y}{z}$"
mathml = converter.convert(latex)
```

### Phase 3: HWP 통합 (Jupyter + Python)

**Week 5-6: HWP 수식 객체 생성**

```python
# 05_hwp_equation_insertion.ipynb

방법 A: HWPX (권장)
- MathML을 HWPX XML에 삽입
- <equation> 태그로 래핑

방법 B: HWP 5.0 (복잡함)
- PyWin32로 아래한글 Automation
- hwpObject.InsertEquation(mathml)
```

**Week 6-7: 전체 파이프라인**

```python
# 06_full_pipeline_test.ipynb

def convert_hwp_formulas(input_file, output_file):
    # 1. HWP 파일 로드
    doc = load_hwp(input_file)

    # 2. 텍스트 추출
    paragraphs = extract_text(doc)

    # 3. 수식 패턴 감지
    formulas = detect_formulas(paragraphs)

    # 4. 사용자 확인 (선택적)
    confirmed = preview_conversions(formulas)

    # 5. MathML 변환
    mathml_objects = convert_to_mathml(confirmed)

    # 6. HWP에 삽입
    insert_equations(doc, mathml_objects)

    # 7. 저장
    save_hwp(doc, output_file)
```

### Phase 4: 프로덕션 코드 (Python 모듈)

**Week 7-8: 모듈화 및 최적화**

- Jupyter 코드 → Python 모듈 변환
- CLI 도구 작성
- 배치 처리 기능
- 에러 처리 및 로깅

### Phase 5: UI 개발 (옵션)

**Week 9-10: 웹 인터페이스**

- FastAPI 백엔드
- React 프론트엔드
- 파일 업로드/다운로드
- 실시간 미리보기

## 📝 변환 규칙 예시

### 1. 기본 변수 및 숫자
```
입력: "x + y = 10"
출력: [수식 객체] x + y = 10
```

### 2. 지수
```
입력: "x^2 + 2xy + y^2"
출력: [수식 객체] x² + 2xy + y²
```

### 3. 분수
```
입력: "(a+b)/c"
출력: [수식 객체] (a+b)/c (분수 형태)
```

### 4. 근호
```
입력: "sqrt(x^2 + y^2)"
출력: [수식 객체] √(x² + y²)
```

### 5. 그리스 문자
```
입력: "theta = 90도"
출력: [수식 객체] θ = 90°
```

### 6. 복합 수식
```
입력: "x = (-b ± sqrt(b^2 - 4ac)) / (2a)"
출력: [수식 객체] x = (-b ± √(b² - 4ac)) / (2a)
```

## 🧪 테스트 케이스

```python
test_cases = [
    # 단순 변수
    ("x + y", True),
    ("a = 5", True),

    # 지수
    ("x^2", True),
    ("2^n", True),

    # 분수
    ("a/b", True),
    ("(x+y)/z", True),

    # 근호
    ("sqrt(x)", True),
    ("√25", True),

    # 복합
    ("(x^2 + y^2)^(1/2)", True),

    # 제외해야 할 것들
    ("x-ray", False),  # 일반 단어
    ("page x", False),  # 페이지 번호
]
```

## ⚠️ 주의사항 및 제약사항

1. **HWP 버전 호환성**
   - HWP 5.0: OLE 구조 (복잡)
   - HWPX: Open XML (권장)

2. **수식 객체 한계**
   - 아래한글 수식편집기 고유 기능만 지원
   - 복잡한 수식은 수동 검토 필요

3. **패턴 감지 정확도**
   - False Positive: "x-ray" 같은 일반 단어
   - False Negative: 비표준 표기법
   - 사용자 검토 단계 필수

4. **성능**
   - 대용량 문서: 메모리 관리 필요
   - 배치 처리: 진행률 표시

## 🚀 시작하기

### 1. Jupyter Notebook 환경 설정

```bash
# Python 가상환경 생성
cd /home/user/MATHIL
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Jupyter 및 의존성 설치
pip install jupyter notebook
pip install -r backend/requirements.txt

# Jupyter 실행
cd backend/notebooks
jupyter notebook
```

### 2. 첫 번째 노트북 실행

```python
# 01_hwp_structure_analysis.ipynb

import olefile
import zipfile
from lxml import etree

# HWP 파일 열기 테스트
hwp_file = "../tests/sample_files/test.hwp"
ole = olefile.OleFileIO(hwp_file)
ole.listdir()  # 구조 확인
```

## 📚 참고 자료

1. **HWP 파일 포맷**
   - [HWP 파일 포맷 공개 문서](https://www.hancom.com/etc/hwpDownload.do)
   - pyhwp 라이브러리 문서

2. **MathML**
   - [W3C MathML 사양](https://www.w3.org/Math/)
   - LaTeX to MathML 변환기

3. **정규표현식**
   - 수식 패턴 매칭 예제
   - Python re 모듈 문서

## 🎯 마일스톤

- [ ] Week 2: HWP 파일 읽기 및 텍스트 추출 완료
- [ ] Week 4: 수식 패턴 감지 90% 정확도 달성
- [ ] Week 6: MathML 생성 및 HWPX 삽입 성공
- [ ] Week 8: CLI 도구 배포
- [ ] Week 10: 웹 UI 완성 (옵션)

## 💡 향후 확장 가능성

1. **AI 기반 수식 감지**
   - GPT/Claude API로 수식 여부 판단
   - 자연어 → 수식 변환

2. **OCR 통합**
   - 이미지 속 수식 인식
   - 스캔 문서 처리

3. **다국어 지원**
   - 영문, 한글 혼합 수식
   - 다양한 표기법 지원

4. **자동 교정**
   - 수식 문법 검사
   - 최적화 제안
