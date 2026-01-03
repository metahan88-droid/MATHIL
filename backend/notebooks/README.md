# Jupyter Notebooks - HWP 수식 변환기

이 폴더에는 HWP 수식 변환기를 개발하기 위한 Jupyter Notebooks이 포함되어 있습니다.

## 노트북 순서

각 노트북을 순서대로 실행하면서 프로젝트를 단계별로 개발할 수 있습니다:

### 1. `01_hwp_structure_analysis.ipynb`
**HWP 파일 구조 분석**
- HWP 5.0 파일 포맷 이해 (OLE Compound)
- HWPX 파일 포맷 이해 (Open XML)
- 수식 객체 저장 방식 파악
- MathML 구조 분석

### 2. `02_text_extraction.ipynb`
**텍스트 추출**
- HWPX에서 텍스트 추출
- HWP 5.0에서 텍스트 추출
- 문단별 텍스트 분리
- 수식 후보 텍스트 식별

### 3. `03_formula_pattern_detection.ipynb`
**수식 패턴 감지**
- 정교한 정규표현식 패턴 개발
- 복합 수식 감지
- SymPy를 이용한 수식 파싱
- 수식 유효성 검증

### 4. `04_mathml_generation.ipynb` (예정)
**MathML 생성**
- LaTeX → MathML 변환
- MathML 구조 생성
- HWP 수식 객체 형식 준비

### 5. `05_hwp_equation_insertion.ipynb` (예정)
**HWP 수식 삽입**
- MathML을 HWPX에 삽입
- HWP 5.0 Automation API 사용
- 원본 텍스트 치환

### 6. `06_full_pipeline_test.ipynb` (예정)
**전체 파이프라인**
- 엔드투엔드 테스트
- 성능 최적화
- 배치 처리

## 시작하기

### 1. 의존성 설치

```bash
# 프로젝트 루트에서
cd /home/user/MATHIL
pip install -r backend/requirements.txt
```

### 2. Jupyter Notebook 실행

```bash
cd backend/notebooks
jupyter notebook
```

브라우저가 자동으로 열리며 노트북 목록이 표시됩니다.

### 3. 테스트 파일 준비

`../tests/sample_files/` 폴더에 다음 파일들을 준비하세요:
- `test.hwp` - 수식이 포함된 HWP 5.0 파일
- `test.hwpx` - 수식이 포함된 HWPX 파일

수식 예제:
- x^2 + y^2 = r^2
- 근의 공식: x = (-b ± √(b²-4ac)) / 2a
- 원의 넓이: A = πr²

## 학습 경로

### 초보자
1. 노트북 1-3을 순서대로 실행
2. 각 셀의 주석을 읽고 이해
3. 코드를 수정하며 실험

### 중급자
1. 노트북 1-3을 빠르게 실행
2. 패턴 정의 수정 및 확장
3. 새로운 수식 타입 추가

### 고급자
1. 전체 노트북 검토
2. Python 모듈로 변환
3. 성능 최적화 및 배포

## 팁

### Jupyter Notebook 단축키
- `Shift + Enter`: 셀 실행 후 다음 셀로 이동
- `Ctrl + Enter`: 셀 실행
- `A`: 위에 셀 추가
- `B`: 아래에 셀 추가
- `DD`: 셀 삭제
- `M`: 마크다운 모드
- `Y`: 코드 모드

### 디버깅
- `print()` 대신 변수명만 입력하면 자동으로 출력됩니다
- `?function_name`: 함수 도움말 보기
- `??function_name`: 함수 소스코드 보기

### 시각화
```python
import matplotlib.pyplot as plt
%matplotlib inline  # 노트북 내에서 그래프 표시
```

## 문제 해결

### 라이브러리 임포트 오류
```bash
pip install [library-name]
```

### Jupyter Notebook이 시작되지 않음
```bash
# Jupyter 재설치
pip install --upgrade jupyter notebook
```

### 한글 깨짐
```python
# 한글 폰트 설정
import matplotlib.pyplot as plt
plt.rcParams['font.family'] = 'NanumGothic'
```

## 다음 단계

노트북 개발이 완료되면:
1. 코드를 `../src/` 모듈로 변환
2. 단위 테스트 작성
3. CLI 도구 개발
4. 웹 API 구축
