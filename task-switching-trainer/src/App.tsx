import { useEffect, useState } from 'react';

import { TaskArea } from './components/TaskArea';
import { RuleIndicator } from './components/RuleIndicator';
import { Controls } from './components/Controls';
import { StatsPanel } from './components/StatsPanel';
import { AnswerButtons } from './components/AnswerButtons';
import { AnalyticsChart } from './components/AnalyticsChart';
import { HistoryTable } from './components/HistoryTable';

import { useGameLogic } from './hooks/useGameLogic';
import { loadHistory } from './utils/storage';

import type { SessionStats } from './types/game';

import './styles/app.css';

function App() {
  const {
    currentRule,
    task,
    isPlaying,
    stats,
    startSession,
    handleAnswer,
  } = useGameLogic();

  const [history, setHistory] = useState<SessionStats[]>([]);

  useEffect(() => {
    setHistory(loadHistory());
  }, [isPlaying]);

  return (
    <div className="app">
      <h1>Task Switching Trainer</h1>

      <Controls onStart={startSession} />

      {
        isPlaying && task && (
          <>
            <RuleIndicator rule={currentRule} />

            <TaskArea symbol={task.symbol} />

            <AnswerButtons
              rule={currentRule}
              onAnswer={handleAnswer}
            />
          </>
        )
      }

      <StatsPanel stats={stats} />

      <AnalyticsChart history={history} />

      <HistoryTable history={history} />
    </div>
  );
}

export default App;