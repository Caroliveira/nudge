import React, { useState, useEffect } from 'react';
import { Download } from 'lucide-react';
import SettingsRow from './SettingsRow';
import Papa from 'papaparse';
import { t } from '@/text';
import { useStore } from '../store/useStore';
import { IMPORT_CONFIG } from '../constants';

const CsvExport: React.FC = () => {
  const { tasks } = useStore();
  const [exportStatus, setExportStatus] = useState<string | null>(null);

  useEffect(() => {
    if (!exportStatus) return;
    const timer = setTimeout(() => {
      setExportStatus(null);
    }, IMPORT_CONFIG.STATUS_MESSAGE_DURATION_MS);
    return () => clearTimeout(timer);
  }, [exportStatus]);

  const handleExportCSV = () => {
    try {
      if (tasks.length === 0) {
        setExportStatus(t('export.failed'));
        return;
      }

      const exportData = tasks.map((task) => ({
        id: task.id,
        title: task.title,
        effort: task.level.toLowerCase(),
        interval: task.recurrenceInterval || 1,
        unit: task.recurrenceUnit || 'none',
        isCompleted: task.isCompleted ?? false,
        lastCompletedAt: task.lastCompletedAt ?? '',
        nextAvailableAt: task.nextAvailableAt ?? '',
      }));

      const csvContent = Papa.unparse(exportData);
      const blob = new Blob(['\uFEFF', csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', 'nudge_tasks_export.csv');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setExportStatus(t('export.success', { count: tasks.length }));
    } catch {
      setExportStatus(t('export.failed'));
    }
  };

  return (
    <li>
      <SettingsRow
        icon={Download}
        title={t('export.button')}
        description={t(tasks.length === 0 ? 'export.empty' : 'export.description')}
        onClick={handleExportCSV}
        disabled={tasks.length === 0}
        ariaLabel={t('export.ariaLabel')}
      />
      {exportStatus && <p className="pl-16 pr-4 pb-3 -mt-1.5 text-sm text-accent font-medium" role="status">{exportStatus}</p>}
    </li>
  );
};

export default CsvExport;
