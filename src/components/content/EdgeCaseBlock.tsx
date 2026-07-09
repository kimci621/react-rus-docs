import { EdgeCase } from '@/types';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Icon } from '@/components/ui/Icon';

interface EdgeCaseBlockProps {
  cases: EdgeCase[];
}

export function EdgeCaseBlock({ cases }: EdgeCaseBlockProps) {
  return (
    <div className="my-8 space-y-6">
      <h3 className="text-lg font-semibold text-[#F5F6F7] flex items-center gap-2">
        <Icon name="bug" size={20} className="text-[#FFA726]" />
        Типичные ошибки
      </h3>

      {cases.map((edgeCase, i) => (
        <Card key={i}>
          <div className="flex items-start gap-2 mb-3">
            <Badge variant="warning">Проблема</Badge>
            <h4 className="text-[#F5F6F7] font-medium">{edgeCase.title}</h4>
          </div>

          <p className="text-[#999DA5] text-sm mb-3">{edgeCase.problem}</p>

          {/* Code example */}
          {edgeCase.code && (
            <pre className="bg-[#161618] rounded-md p-4 mb-3 overflow-x-auto text-sm">
              <code>{edgeCase.code}</code>
            </pre>
          )}

          {/* Explanation */}
          <div className="bg-[#232326] rounded p-3 border-l-2 border-[#FFA726] mb-3">
            <p className="text-sm text-[#999DA5]">
              <span className="text-[#FFA726] font-medium">🔍 Почему: </span>
              {edgeCase.explanation}
            </p>
          </div>

          {/* Fix */}
          <div className="bg-[#232326] rounded p-3 border-l-2 border-[#4CAF50]">
            <p className="text-sm text-[#999DA5]">
              <span className="text-[#4CAF50] font-medium">
                ✅ Как исправить:{' '}
              </span>
              {edgeCase.fix}
            </p>
          </div>
        </Card>
      ))}
    </div>
  );
}
