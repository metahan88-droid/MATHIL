# HWP 수식 변환기 백엔드

HWP/HWPX 파일의 텍스트를 아래한글 수식편집기 객체로 자동 변환하는 Python 백엔드

## 설치

```bash
# Python 가상환경 생성 (권장)
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# 의존성 설치
pip install -r requirements.txt
```

## 사용법

### 1. Jupyter Notebook으로 시작하기

```bash
cd notebooks
jupyter notebook
```

각 노트북을 순서대로 실행:
1. `01_hwp_structure_analysis.ipynb` - HWP 파일 구조 분석
2. `02_text_extraction.ipynb` - 텍스트 추출
3. `03_formula_pattern_detection.ipynb` - 수식 패턴 감지
4. `04_mathml_generation.ipynb` - MathML 생성
5. `05_hwp_equation_insertion.ipynb` - HWP 수식 삽입
6. `06_full_pipeline_test.ipynb` - 전체 파이프라인

### 2. Python 모듈로 사용하기 (개발 예정)

```python
from src.converters.hwp_formula_converter import convert_formulas

convert_formulas(
    input_file="input.hwp",
    output_file="output.hwp",
    auto_detect=True
)
```

## 프로젝트 구조

```
backend/
├── notebooks/          # Jupyter 개발 환경
├── src/
│   ├── parsers/       # HWP/HWPX 파서
│   ├── detectors/     # 수식 패턴 감지
│   ├── converters/    # 변환 로직
│   └── utils/         # 유틸리티
├── tests/             # 테스트 및 샘플 파일
├── requirements.txt   # Python 의존성
└── README.md
```

## 지원 패턴

- **변수**: x, y, z, a, b, c
- **지수**: x^2, y^3, z^n
- **분수**: a/b, (a+b)/c
- **근호**: sqrt(x), √x
- **그리스 문자**: alpha, beta, theta, pi
- **수학 기호**: ±, ×, ÷, ≤, ≥, ≠

## 개발 현황

- [x] 프로젝트 구조 생성
- [ ] HWP 파일 파싱
- [ ] 수식 패턴 감지
- [ ] MathML 생성
- [ ] HWP 수식 삽입
- [ ] CLI 도구
- [ ] 웹 API
