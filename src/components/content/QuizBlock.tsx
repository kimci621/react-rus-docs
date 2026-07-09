'use client';

import { useState, useCallback } from 'react';
import { QuizQuestion } from '@/types';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Icon } from '@/components/ui/Icon';

interface QuizBlockProps {
  questions: QuizQuestion[];
}

type QuizPhase = 'answering' | 'results';

export function QuizBlock({ questions }: QuizBlockProps) {
  const [phase, setPhase] = useState<QuizPhase>('answering');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [currentQuestion, setCurrentQuestion] = useState(0);

  const allAnswered = questions.every((q) => answers[q.id] !== undefined);
  const correctCount = questions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;

  const selectAnswer = useCallback(
    (questionId: string, optionIndex: number) => {
      if (phase === 'results') return;
      setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
    },
    [phase]
  );

  const handleCheck = () => {
    setPhase('results');
    setCurrentQuestion(0);
  };

  const handleRetry = () => {
    setPhase('answering');
    setAnswers({});
    setCurrentQuestion(0);
  };

  const q = questions[currentQuestion];
  if (!q) return null;

  return (
    <Card className="my-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-[#F5F6F7]">Проверь себя</h3>
        <Badge variant="info">
          {currentQuestion + 1} / {questions.length}
        </Badge>
      </div>

      {/* Question text */}
      <p className="text-[#F5F6F7] font-medium mb-4">{q.question}</p>

      {/* Options */}
      <div className="space-y-2 mb-4">
        {q.options.map((option, i) => {
          const isSelected = answers[q.id] === i;
          const isCorrectOption = i === q.correctIndex;
          const showResult = phase === 'results';

          let optionStyle =
            'border-[#343A46] hover:border-[#444C58] hover:bg-[#343A46]';
          if (showResult && isCorrectOption) {
            optionStyle = 'border-[#4CAF50] bg-[#4CAF50]/10';
          } else if (showResult && isSelected && !isCorrectOption) {
            optionStyle = 'border-[#EF5350] bg-[#EF5350]/10';
          } else if (!showResult && isSelected) {
            optionStyle = 'border-[#58C4DC] bg-[#58C4DC]/10';
          }

          return (
            <button
              key={i}
              onClick={() => selectAnswer(q.id, i)}
              className={`w-full text-left p-3 rounded border transition-all duration-200 cursor-pointer ${optionStyle} text-[#F5F6F7]`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center text-xs ${
                    showResult && isCorrectOption
                      ? 'border-[#4CAF50] bg-[#4CAF50] text-[#1B1B1F]'
                      : showResult && isSelected && !isCorrectOption
                        ? 'border-[#EF5350] bg-[#EF5350] text-[#1B1B1F]'
                        : isSelected
                          ? 'border-[#58C4DC] bg-[#58C4DC] text-[#1B1B1F]'
                          : 'border-[#343A46]'
                  }`}
                >
                  {showResult && isCorrectOption && <Icon name="check" size={10} />}
                  {showResult && isSelected && !isCorrectOption && (
                    <span className="text-[10px] leading-none">✗</span>
                  )}
                  {!showResult && isSelected && (
                    <span className="text-[8px] leading-none">●</span>
                  )}
                </span>
                <span>{option}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Question navigation — answering phase */}
      {phase === 'answering' && (
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setCurrentQuestion((prev) => Math.max(0, prev - 1))}
            disabled={currentQuestion === 0}
          >
            ← Назад
          </Button>

          {currentQuestion < questions.length - 1 ? (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setCurrentQuestion((prev) => prev + 1)}
              disabled={answers[q.id] === undefined}
            >
              Далее →
            </Button>
          ) : (
            <Button
              variant="primary"
              size="sm"
              onClick={handleCheck}
              disabled={!allAnswered}
            >
              Проверить ответы
            </Button>
          )}
        </div>
      )}

      {/* Results view */}
      {phase === 'results' && (
        <div className="mt-6 pt-4 border-t border-[#343A46]">
          {/* Navigation between questions in results */}
          <div className="flex items-center justify-between mb-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCurrentQuestion((prev) => Math.max(0, prev - 1))}
              disabled={currentQuestion === 0}
            >
              ← Предыдущий
            </Button>
            <span className="text-sm text-[#999DA5]">
              Вопрос {currentQuestion + 1} из {questions.length}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() =>
                setCurrentQuestion((prev) =>
                  Math.min(questions.length - 1, prev + 1)
                )
              }
              disabled={currentQuestion === questions.length - 1}
            >
              Следующий →
            </Button>
          </div>

          {/* Explanation */}
          <div className="bg-[#232326] rounded p-4 border border-[#343A46]">
            <p className="text-sm text-[#999DA5] leading-relaxed">
              <span className="text-[#58C4DC] font-medium">Пояснение: </span>
              {q.explanation}
            </p>
          </div>

          {/* Score */}
          <div className="mt-6 pt-4 border-t border-[#343A46] flex items-center justify-between">
            <div>
              <span className="text-[#F5F6F7] font-medium">
                {correctCount} / {questions.length}
              </span>
              <span className="text-[#999DA5] text-sm"> правильно</span>
            </div>
            <Button variant="secondary" size="sm" onClick={handleRetry}>
              Пройти заново
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}
