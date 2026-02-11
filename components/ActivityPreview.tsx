import React, { useState } from 'react';
import { DesmosActivity } from '../types';
import { ScreenCard } from './ScreenCard';
import { Button } from './Button';
import {
  Target,
  Clock,
  GraduationCap,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  FileJson,
} from 'lucide-react';

interface ActivityPreviewProps {
  activity: DesmosActivity;
}

export const ActivityPreview: React.FC<ActivityPreviewProps> = ({ activity }) => {
  const [showGuide, setShowGuide] = useState(false);
  const [jsonCopied, setJsonCopied] = useState(false);

  const handleCopyJson = async () => {
    await navigator.clipboard.writeText(JSON.stringify(activity, null, 2));
    setJsonCopied(true);
    setTimeout(() => setJsonCopied(false), 2000);
  };

  return (
    <div className="space-y-5">
      {/* Activity Header */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-5 text-white">
        <h2 className="text-xl font-bold mb-3">{activity.title}</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
          <div className="flex items-center space-x-2">
            <GraduationCap size={16} className="opacity-75" />
            <span>{activity.gradeLevel}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock size={16} className="opacity-75" />
            <span>{activity.duration}</span>
          </div>
          <div className="flex items-center space-x-2">
            <BookOpen size={16} className="opacity-75" />
            <span>{activity.screens.length}개 스크린</span>
          </div>
        </div>
      </div>

      {/* Learning Objectives */}
      <div className="bg-white border border-slate-200 rounded-xl p-4">
        <h3 className="text-sm font-semibold text-slate-700 flex items-center space-x-2 mb-2">
          <Target size={16} className="text-blue-500" />
          <span>학습 목표</span>
        </h3>
        <ul className="space-y-1">
          {activity.learningObjectives.map((obj, i) => (
            <li key={i} className="text-sm text-slate-600 flex items-start space-x-2">
              <span className="text-blue-400 mt-1">&#8226;</span>
              <span>{obj}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Standards */}
      {activity.standardsAlignment && (
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <h3 className="text-sm font-semibold text-slate-700 mb-1">교육과정 성취기준</h3>
          <p className="text-sm text-slate-600">{activity.standardsAlignment}</p>
        </div>
      )}

      {/* Screens */}
      <div>
        <h3 className="text-sm font-semibold text-slate-700 mb-3">
          스크린 구성 ({activity.screens.length}개)
        </h3>
        <div className="space-y-2">
          {activity.screens.map((screen) => (
            <ScreenCard key={screen.screenNumber} screen={screen} />
          ))}
        </div>
      </div>

      {/* Teacher Guide */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl overflow-hidden">
        <button
          onClick={() => setShowGuide(!showGuide)}
          className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-amber-100 transition-colors"
        >
          <h3 className="text-sm font-semibold text-amber-800">수업 진행 가이드</h3>
          {showGuide ? <ChevronUp size={16} className="text-amber-500" /> : <ChevronDown size={16} className="text-amber-500" />}
        </button>
        {showGuide && (
          <div className="px-4 pb-4 text-sm text-amber-700 whitespace-pre-wrap leading-relaxed">
            {activity.teacherGuide}
          </div>
        )}
      </div>

      {/* Export */}
      <div className="flex space-x-3">
        <Button
          variant="secondary"
          onClick={handleCopyJson}
          className="flex-1"
          icon={jsonCopied ? <Check size={16} className="text-green-500" /> : <FileJson size={16} />}
        >
          {jsonCopied ? 'JSON 복사됨!' : 'JSON 복사'}
        </Button>
        <Button
          variant="secondary"
          onClick={async () => {
            // Copy all expressions for easy Desmos import
            const allExpressions = activity.screens
              .filter(s => s.type === 'graph' && s.content.expressions)
              .flatMap(s => s.content.expressions!.map(e => e.latex));
            if (allExpressions.length > 0) {
              await navigator.clipboard.writeText(allExpressions.join('\n'));
            }
          }}
          className="flex-1"
          icon={<Copy size={16} />}
        >
          전체 수식 복사
        </Button>
      </div>
    </div>
  );
};
