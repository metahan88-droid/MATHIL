import React, { useState } from 'react';
import { RequirementForm } from './components/RequirementForm';
import { ActivityPreview } from './components/ActivityPreview';
import { Button } from './components/Button';
import { generateDesmosActivity } from './services/geminiService';
import { AppState, ActivityRequirement, DesmosActivity } from './types';
import { LayoutDashboard, RotateCcw, AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [activity, setActivity] = useState<DesmosActivity | null>(null);
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleGenerate = async (requirements: ActivityRequirement) => {
    setAppState(AppState.PROCESSING);
    setErrorMessage(null);
    setActivity(null);

    try {
      const result = await generateDesmosActivity(requirements);
      setActivity(result);
      setAppState(AppState.COMPLETE);
    } catch (error: any) {
      console.error(error);
      setAppState(AppState.ERROR);
      setErrorMessage(error.message || "액티비티 생성 중 오류가 발생했습니다.");
    }
  };

  const handleReset = () => {
    setActivity(null);
    setAppState(AppState.IDLE);
    setErrorMessage(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <LayoutDashboard className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-800 tracking-tight leading-tight">
                데스모스 클래스룸 액티비티 생성기
              </h1>
              <p className="text-xs text-slate-400">Desmos Classroom Activity Generator</p>
            </div>
          </div>
          <div className="text-xs text-slate-400 font-medium hidden sm:block">
            Gemini AI Powered
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

          {/* Left Column: Input (2/5) */}
          <div className="lg:col-span-2">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 sticky top-24">
              <h2 className="text-base font-semibold text-slate-800 mb-4 flex items-center">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 text-blue-600 text-xs font-bold mr-2">1</span>
                요구사항 입력
              </h2>
              <RequirementForm
                onSubmit={handleGenerate}
                isLoading={appState === AppState.PROCESSING}
              />
            </div>
          </div>

          {/* Right Column: Output (3/5) */}
          <div className="lg:col-span-3">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 min-h-[600px]">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-semibold text-slate-800 flex items-center">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 text-blue-600 text-xs font-bold mr-2">2</span>
                  생성된 액티비티
                </h2>
                {activity && (
                  <Button
                    variant="ghost"
                    onClick={handleReset}
                    icon={<RotateCcw size={14} />}
                    className="text-xs"
                  >
                    초기화
                  </Button>
                )}
              </div>

              {/* Content Area */}
              {activity ? (
                <ActivityPreview activity={activity} />
              ) : (
                <div className="flex-1 flex items-center justify-center min-h-[400px]">
                  {appState === AppState.PROCESSING ? (
                    <div className="text-center space-y-4">
                      <div className="flex justify-center">
                        <div className="relative">
                          <div className="w-16 h-16 border-4 border-blue-200 rounded-full animate-spin border-t-blue-600"></div>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-700">액티비티 생성 중...</p>
                        <p className="text-xs text-slate-400 mt-1">Gemini AI가 맞춤형 액티비티를 설계하고 있습니다</p>
                      </div>
                    </div>
                  ) : appState === AppState.ERROR ? (
                    <div className="text-center max-w-sm mx-auto space-y-3">
                      <AlertCircle size={48} className="mx-auto text-red-400" />
                      <p className="text-sm font-medium text-red-600">{errorMessage}</p>
                      <Button variant="secondary" onClick={handleReset} className="text-sm">
                        다시 시도
                      </Button>
                    </div>
                  ) : (
                    <div className="text-center max-w-sm mx-auto space-y-3">
                      <LayoutDashboard size={48} className="mx-auto text-slate-300" />
                      <div>
                        <p className="text-sm font-medium text-slate-500">왼쪽에서 요구사항을 입력하고</p>
                        <p className="text-sm text-slate-400">"액티비티 생성하기"를 클릭하세요</p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;
