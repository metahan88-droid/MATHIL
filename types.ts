export enum AppState {
  IDLE = 'IDLE',
  PROCESSING = 'PROCESSING',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR'
}

export interface ActivityRequirement {
  topic: string;
  gradeLevel: string;
  learningObjectives: string;
  duration: string;
  screenCount: number;
  additionalNotes: string;
}

export type ScreenType = 'graph' | 'note' | 'text_input' | 'multiple_choice' | 'table' | 'sketch';

export interface GraphExpression {
  latex: string;
  label?: string;
  color?: string;
  hidden?: boolean;
}

export interface MultipleChoiceOption {
  text: string;
  isCorrect: boolean;
  explanation?: string;
}

export interface TableColumn {
  header: string;
  values: string[];
}

export interface ActivityScreen {
  screenNumber: number;
  title: string;
  type: ScreenType;
  instruction: string;
  content: {
    noteText?: string;
    expressions?: GraphExpression[];
    graphSettings?: {
      xMin?: number;
      xMax?: number;
      yMin?: number;
      yMax?: number;
    };
    inputPrompt?: string;
    sampleAnswer?: string;
    choices?: MultipleChoiceOption[];
    columns?: TableColumn[];
    sketchPrompt?: string;
  };
  clCode?: string;
  teacherTip?: string;
}

export interface DesmosActivity {
  title: string;
  topic: string;
  gradeLevel: string;
  duration: string;
  learningObjectives: string[];
  screens: ActivityScreen[];
  teacherGuide: string;
  standardsAlignment?: string;
}
