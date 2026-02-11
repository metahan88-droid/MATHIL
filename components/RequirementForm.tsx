import React, { useState } from 'react';
import { ActivityRequirement } from '../types';
import { Button } from './Button';
import { Sparkles } from 'lucide-react';

interface RequirementFormProps {
  onSubmit: (req: ActivityRequirement) => void;
  isLoading: boolean;
}

const GRADE_OPTIONS = [
  '초등 3-4학년',
  '초등 5-6학년',
  '중학교 1학년',
  '중학교 2학년',
  '중학교 3학년',
  '고등학교 1학년 (공통수학)',
  '고등학교 2학년 (수학 I/II)',
  '고등학교 3학년 (미적분/확률과통계/기하)',
];

const DURATION_OPTIONS = [
  '15분',
  '20분',
  '30분',
  '45분 (1차시)',
  '90분 (2차시)',
];

const TOPIC_PRESETS = [
  { label: '일차함수와 그래프', topic: '일차함수와 그래프', grade: '중학교 2학년' },
  { label: '이차함수의 성질', topic: '이차함수 y=ax²+bx+c의 그래프와 성질', grade: '중학교 3학년' },
  { label: '삼각함수', topic: '삼각함수의 그래프와 성질', grade: '고등학교 2학년 (수학 I/II)' },
  { label: '도형의 닮음', topic: '도형의 닮음과 닮음비', grade: '중학교 2학년' },
  { label: '미분과 접선', topic: '미분계수와 접선의 방정식', grade: '고등학교 3학년 (미적분/확률과통계/기하)' },
];

export const RequirementForm: React.FC<RequirementFormProps> = ({ onSubmit, isLoading }) => {
  const [form, setForm] = useState<ActivityRequirement>({
    topic: '',
    gradeLevel: '중학교 2학년',
    learningObjectives: '',
    duration: '45분 (1차시)',
    screenCount: 8,
    additionalNotes: '',
  });

  const updateField = <K extends keyof ActivityRequirement>(
    key: K,
    value: ActivityRequirement[K]
  ) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const applyPreset = (preset: typeof TOPIC_PRESETS[number]) => {
    setForm(prev => ({
      ...prev,
      topic: preset.topic,
      gradeLevel: preset.grade,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.topic.trim() || !form.learningObjectives.trim()) return;
    onSubmit(form);
  };

  const isValid = form.topic.trim() && form.learningObjectives.trim();

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Quick Presets */}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          빠른 주제 선택
        </label>
        <div className="flex flex-wrap gap-2">
          {TOPIC_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => applyPreset(preset)}
              className="px-3 py-1.5 text-xs font-medium rounded-full border border-slate-200 bg-white text-slate-600 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 transition-colors"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Topic */}
      <div>
        <label htmlFor="topic" className="block text-sm font-medium text-slate-700 mb-1">
          수업 주제 <span className="text-red-500">*</span>
        </label>
        <input
          id="topic"
          type="text"
          value={form.topic}
          onChange={(e) => updateField('topic', e.target.value)}
          placeholder="예: 일차함수 y=ax+b의 그래프와 성질"
          className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
        />
      </div>

      {/* Grade & Duration Row */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="grade" className="block text-sm font-medium text-slate-700 mb-1">
            학년/수준
          </label>
          <select
            id="grade"
            value={form.gradeLevel}
            onChange={(e) => updateField('gradeLevel', e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
          >
            {GRADE_OPTIONS.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="duration" className="block text-sm font-medium text-slate-700 mb-1">
            수업 시간
          </label>
          <select
            id="duration"
            value={form.duration}
            onChange={(e) => updateField('duration', e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
          >
            {DURATION_OPTIONS.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Learning Objectives */}
      <div>
        <label htmlFor="objectives" className="block text-sm font-medium text-slate-700 mb-1">
          학습 목표 <span className="text-red-500">*</span>
        </label>
        <textarea
          id="objectives"
          value={form.learningObjectives}
          onChange={(e) => updateField('learningObjectives', e.target.value)}
          placeholder="예: 일차함수의 그래프를 그리고 기울기와 y절편의 의미를 설명할 수 있다."
          rows={3}
          className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none transition-colors"
        />
      </div>

      {/* Screen Count */}
      <div>
        <label htmlFor="screenCount" className="block text-sm font-medium text-slate-700 mb-1">
          스크린 수: <span className="font-bold text-blue-600">{form.screenCount}개</span>
        </label>
        <input
          id="screenCount"
          type="range"
          min={4}
          max={16}
          value={form.screenCount}
          onChange={(e) => updateField('screenCount', parseInt(e.target.value))}
          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
        />
        <div className="flex justify-between text-xs text-slate-400 mt-1">
          <span>4개 (짧은 활동)</span>
          <span>16개 (긴 활동)</span>
        </div>
      </div>

      {/* Additional Notes */}
      <div>
        <label htmlFor="notes" className="block text-sm font-medium text-slate-700 mb-1">
          추가 요구사항 <span className="text-slate-400">(선택)</span>
        </label>
        <textarea
          id="notes"
          value={form.additionalNotes}
          onChange={(e) => updateField('additionalNotes', e.target.value)}
          placeholder="예: 슬라이더를 활용한 탐구 활동 포함, 실생활 맥락 문제 포함 등"
          rows={2}
          className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none transition-colors"
        />
      </div>

      {/* Submit */}
      <Button
        type="submit"
        disabled={!isValid || isLoading}
        isLoading={isLoading}
        className="w-full py-3 text-base"
        icon={<Sparkles size={20} />}
      >
        액티비티 생성하기
      </Button>
    </form>
  );
};
