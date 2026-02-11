import React, { useState } from 'react';
import { ActivityScreen, ScreenType } from '../types';
import {
  BookOpen,
  LineChart,
  MessageSquare,
  CheckCircle2,
  Table2,
  Pencil,
  ChevronDown,
  ChevronUp,
  Code2,
  Lightbulb,
  Copy,
  Check,
} from 'lucide-react';

const SCREEN_TYPE_CONFIG: Record<ScreenType, { label: string; icon: React.ReactNode; color: string; bg: string }> = {
  note: { label: '안내/설명', icon: <BookOpen size={14} />, color: 'text-emerald-700', bg: 'bg-emerald-50 border-emerald-200' },
  graph: { label: '그래프', icon: <LineChart size={14} />, color: 'text-blue-700', bg: 'bg-blue-50 border-blue-200' },
  text_input: { label: '텍스트 입력', icon: <MessageSquare size={14} />, color: 'text-purple-700', bg: 'bg-purple-50 border-purple-200' },
  multiple_choice: { label: '객관식', icon: <CheckCircle2 size={14} />, color: 'text-amber-700', bg: 'bg-amber-50 border-amber-200' },
  table: { label: '표', icon: <Table2 size={14} />, color: 'text-rose-700', bg: 'bg-rose-50 border-rose-200' },
  sketch: { label: '스케치', icon: <Pencil size={14} />, color: 'text-cyan-700', bg: 'bg-cyan-50 border-cyan-200' },
};

interface ScreenCardProps {
  screen: ActivityScreen;
}

const CopyButton: React.FC<{ text: string }> = ({ text }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="p-1 text-slate-400 hover:text-slate-600 transition-colors"
      title="복사"
    >
      {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
    </button>
  );
};

export const ScreenCard: React.FC<ScreenCardProps> = ({ screen }) => {
  const [expanded, setExpanded] = useState(false);
  const config = SCREEN_TYPE_CONFIG[screen.type];

  return (
    <div className="border border-slate-200 rounded-xl bg-white overflow-hidden transition-shadow hover:shadow-md">
      {/* Header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
      >
        <div className="flex items-center space-x-3 min-w-0">
          <span className="flex-shrink-0 flex items-center justify-center w-7 h-7 rounded-full bg-slate-100 text-slate-600 text-xs font-bold">
            {screen.screenNumber}
          </span>
          <span className={`flex-shrink-0 inline-flex items-center space-x-1 px-2 py-0.5 rounded-full border text-xs font-medium ${config.bg} ${config.color}`}>
            {config.icon}
            <span>{config.label}</span>
          </span>
          <span className="text-sm font-medium text-slate-800 truncate">{screen.title}</span>
        </div>
        {expanded ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
      </button>

      {/* Content */}
      {expanded && (
        <div className="px-4 pb-4 space-y-3 border-t border-slate-100">
          {/* Instruction */}
          <div className="pt-3">
            <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">{screen.instruction}</p>
          </div>

          {/* Type-specific content */}
          {screen.type === 'note' && screen.content.noteText && (
            <div className="bg-emerald-50 rounded-lg p-3 text-sm text-emerald-800 whitespace-pre-wrap">
              {screen.content.noteText}
            </div>
          )}

          {screen.type === 'graph' && screen.content.expressions && (
            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">수식 목록</h4>
              <div className="bg-slate-50 rounded-lg p-3 space-y-1.5">
                {screen.content.expressions.map((expr, i) => (
                  <div key={i} className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      {expr.color && (
                        <span
                          className="w-3 h-3 rounded-full flex-shrink-0"
                          style={{ backgroundColor: expr.color }}
                        />
                      )}
                      <code className="font-mono text-slate-800">{expr.latex}</code>
                    </div>
                    <div className="flex items-center space-x-2">
                      {expr.label && <span className="text-xs text-slate-500">{expr.label}</span>}
                      <CopyButton text={expr.latex} />
                    </div>
                  </div>
                ))}
              </div>
              {screen.content.graphSettings && (
                <p className="text-xs text-slate-500">
                  범위: x[{screen.content.graphSettings.xMin}, {screen.content.graphSettings.xMax}]
                  {' '}y[{screen.content.graphSettings.yMin}, {screen.content.graphSettings.yMax}]
                </p>
              )}
            </div>
          )}

          {screen.type === 'text_input' && (
            <div className="space-y-2">
              {screen.content.inputPrompt && (
                <div className="bg-purple-50 rounded-lg p-3 text-sm text-purple-800">
                  {screen.content.inputPrompt}
                </div>
              )}
              {screen.content.sampleAnswer && (
                <div className="text-xs text-slate-500">
                  <span className="font-medium">예시 답안:</span> {screen.content.sampleAnswer}
                </div>
              )}
            </div>
          )}

          {screen.type === 'multiple_choice' && screen.content.choices && (
            <div className="space-y-1.5">
              {screen.content.choices.map((choice, i) => (
                <div
                  key={i}
                  className={`flex items-start space-x-2 p-2 rounded-lg text-sm ${
                    choice.isCorrect ? 'bg-green-50 border border-green-200' : 'bg-slate-50'
                  }`}
                >
                  <span className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                    choice.isCorrect ? 'bg-green-500 text-white' : 'bg-slate-300 text-white'
                  }`}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  <div>
                    <p className="text-slate-800">{choice.text}</p>
                    {choice.explanation && (
                      <p className="text-xs text-slate-500 mt-0.5">{choice.explanation}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {screen.type === 'table' && screen.content.columns && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr>
                    {screen.content.columns.map((col, i) => (
                      <th key={i} className="border border-slate-200 bg-slate-50 px-3 py-1.5 text-left font-medium text-slate-700">
                        {col.header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {screen.content.columns[0]?.values.map((_, rowIdx) => (
                    <tr key={rowIdx}>
                      {screen.content.columns!.map((col, colIdx) => (
                        <td key={colIdx} className="border border-slate-200 px-3 py-1.5 text-slate-600">
                          {col.values[rowIdx] || <span className="text-slate-300 italic">입력란</span>}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {screen.type === 'sketch' && screen.content.sketchPrompt && (
            <div className="bg-cyan-50 rounded-lg p-3 text-sm text-cyan-800 flex items-start space-x-2">
              <Pencil size={16} className="flex-shrink-0 mt-0.5" />
              <span>{screen.content.sketchPrompt}</span>
            </div>
          )}

          {/* CL Code */}
          {screen.clCode && (
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center space-x-1">
                  <Code2 size={12} />
                  <span>CL 코드</span>
                </h4>
                <CopyButton text={screen.clCode} />
              </div>
              <pre className="bg-slate-900 text-slate-100 rounded-lg p-3 text-xs font-mono overflow-x-auto whitespace-pre-wrap">
                {screen.clCode}
              </pre>
            </div>
          )}

          {/* Teacher Tip */}
          {screen.teacherTip && (
            <div className="flex items-start space-x-2 bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm">
              <Lightbulb size={16} className="text-amber-500 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-medium text-amber-800">교사 팁: </span>
                <span className="text-amber-700">{screen.teacherTip}</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
