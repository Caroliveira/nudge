import React, { useRef, useState, useEffect } from 'react';
import { FileDown, Upload } from 'lucide-react';
import SettingsRow from './SettingsRow';
import Papa from 'papaparse';
import { t } from '@/text';
import { CsvTaskRow } from '../types';
import { useStore } from '../store/useStore';
import { IMPORT_CONFIG } from '../constants';
import { validateHeaders, processImportedTasks } from '../utils/csvUtils';


const CsvImport: React.FC = () => {
  const { tasks, addTask } = useStore();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importStatus, setImportStatus] = useState<string | null>(null);

  useEffect(() => {
    if (!importStatus) return;
    const timer = setTimeout(() => {
      setImportStatus(null);
    }, IMPORT_CONFIG.STATUS_MESSAGE_DURATION_MS);
    return () => clearTimeout(timer);
  }, [importStatus]);

  const handleImportCSV = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > IMPORT_CONFIG.MAX_FILE_SIZE_BYTES) {
      setImportStatus(t('import.tooLarge'));
      return;
    }

    Papa.parse<CsvTaskRow>(file, {
      header: true,
      skipEmptyLines: true,
      transformHeader: (h) => h.replace(/^\uFEFF/, '').trim().toLowerCase(),
      complete: (results) => {
        try {
          const { data, meta } = results;

          if (results.errors && results.errors.length > 0) {
            setImportStatus(t('import.parseError', { message: results.errors[0].message }));
            return;
          }

          const headers = meta.fields || [];
          if (!validateHeaders(headers)) {
            setImportStatus(t('import.invalidFormat'));
            return;
          }

          const { tasksToAdd, skippedCount, count } = processImportedTasks(data, tasks);

          tasksToAdd.forEach((task) => addTask(task));

          const skippedMsg = skippedCount > 0 ? t('import.duplicatesSkipped', { count: skippedCount }) : '';
          setImportStatus(t('import.success', { count, skippedMsg }));
        } catch {
          setImportStatus(t('import.failed'));
        }
      },
      error: (error) => {
        setImportStatus(t('import.failedMessage', { message: error.message }));
      }
    });

    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const downloadTemplate = () => {
    const csvContent =
      `data:text/csv;charset=utf-8,title,effort,interval,unit\n${t('import.example1')},low,1,days\n${t('import.example2')},high,1,weeks`;

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'nudge_exemplo.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Two rows of the list: bring cards in from a file, and the example file to fill in.
  return (
    <>
      <li>
        <SettingsRow
          icon={Upload}
          title={t('import.button')}
          description={t('import.description')}
          onClick={() => fileInputRef.current?.click()}
        />
        {importStatus && <p className="pl-16 pr-4 pb-3 -mt-1.5 text-sm text-accent font-medium" role="status">{importStatus}</p>}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleImportCSV}
          accept=".csv"
          className="hidden"
          aria-label={t('import.ariaLabel')}
        />
      </li>
      <li>
        <SettingsRow
          icon={FileDown}
          title={t('import.template')}
          description={t('import.templateDescription')}
          onClick={downloadTemplate}
        />
      </li>
    </>
  );
};

export default CsvImport;
