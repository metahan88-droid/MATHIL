import { GoogleGenAI } from "@google/genai";
import { ActivityRequirement, DesmosActivity } from "../types";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key가 환경 변수에 설정되지 않았습니다. .env.local 파일에 GEMINI_API_KEY를 설정해주세요.");
  }
  return new GoogleGenAI({ apiKey });
};

const buildPrompt = (req: ActivityRequirement): string => {
  return `당신은 데스모스 클래스룸 액티비티(Desmos Classroom Activity) 설계 전문가입니다.
아래 요구사항을 바탕으로 데스모스 클래스룸 액티비티를 JSON 형식으로 설계해주세요.

## 요구사항
- 주제: ${req.topic}
- 학년/수준: ${req.gradeLevel}
- 학습 목표: ${req.learningObjectives}
- 수업 시간: ${req.duration}
- 스크린 수: ${req.screenCount}개
${req.additionalNotes ? `- 추가 요구사항: ${req.additionalNotes}` : ''}

## 스크린 타입 설명
- "note": 교사 설명/안내 텍스트 스크린
- "graph": 데스모스 그래프 스크린 (수식 포함)
- "text_input": 학생 텍스트 입력 스크린
- "multiple_choice": 객관식 선택 스크린
- "table": 표 입력 스크린
- "sketch": 그림 그리기 스크린

## 설계 원칙
1. 첫 스크린은 "note" 타입으로 학습 목표와 안내를 제시
2. 다양한 스크린 타입을 활용하여 학생 참여도 극대화
3. 점진적 난이도 구성 (쉬운 것 → 어려운 것)
4. graph 스크린에는 반드시 유효한 LaTeX 수식 포함
5. CL(Computation Layer) 코드는 데스모스 CL 문법에 맞게 작성
6. 교사 팁은 실용적이고 구체적으로 작성
7. 마지막 스크린은 정리/반성 스크린으로 구성
8. 모든 텍스트는 한국어로 작성

## 반드시 아래 JSON 구조를 따르세요 (다른 텍스트 없이 JSON만 출력):
{
  "title": "액티비티 제목",
  "topic": "주제",
  "gradeLevel": "학년",
  "duration": "소요 시간",
  "learningObjectives": ["목표1", "목표2"],
  "screens": [
    {
      "screenNumber": 1,
      "title": "스크린 제목",
      "type": "note | graph | text_input | multiple_choice | table | sketch",
      "instruction": "학생에게 보이는 안내문",
      "content": {
        "noteText": "note 타입일 때 본문 텍스트",
        "expressions": [{"latex": "y=x^2", "label": "이차함수", "color": "#2d70b3"}],
        "graphSettings": {"xMin": -10, "xMax": 10, "yMin": -10, "yMax": 10},
        "inputPrompt": "text_input 타입일 때 질문",
        "sampleAnswer": "예시 답안",
        "choices": [{"text": "선택지", "isCorrect": true, "explanation": "해설"}],
        "columns": [{"header": "x", "values": ["1","2","3"]}, {"header": "y", "values": ["","",""]}],
        "sketchPrompt": "sketch 타입일 때 안내"
      },
      "clCode": "// 선택적 CL 코드\\nnumber(\\\"input1\\\")",
      "teacherTip": "이 스크린에서 교사가 주의할 점"
    }
  ],
  "teacherGuide": "전체 수업 진행 가이드",
  "standardsAlignment": "관련 교육과정 성취기준"
}

content 필드에서 해당 타입에 맞는 필드만 포함하세요. 예를 들어 "note" 타입이면 noteText만, "graph" 타입이면 expressions와 graphSettings만 포함합니다.`;
};

export const generateDesmosActivity = async (
  requirements: ActivityRequirement
): Promise<DesmosActivity> => {
  const client = getClient();
  const prompt = buildPrompt(requirements);

  try {
    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("Gemini로부터 응답을 받지 못했습니다.");
    }

    // Parse JSON - try to extract JSON from the response
    let jsonStr = text.trim();
    // Remove markdown code block if present
    if (jsonStr.startsWith('```')) {
      jsonStr = jsonStr.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '');
    }

    const activity: DesmosActivity = JSON.parse(jsonStr);

    // Validate basic structure
    if (!activity.title || !activity.screens || !Array.isArray(activity.screens)) {
      throw new Error("생성된 액티비티의 구조가 올바르지 않습니다.");
    }

    return activity;
  } catch (error: any) {
    if (error instanceof SyntaxError) {
      console.error("JSON 파싱 오류:", error);
      throw new Error("AI 응답을 파싱하는 중 오류가 발생했습니다. 다시 시도해주세요.");
    }
    console.error("Gemini API 오류:", error);
    throw error;
  }
};
