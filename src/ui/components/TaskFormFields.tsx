import { format, parseISO } from 'date-fns';
import { useMemo } from 'react';
import type { TaskPriority } from '../../domain/task';
import { ChipRow } from './ChipRow';
import { InlineMessage } from './InlineMessage';
import { SectionLabel } from './SectionLabel';
import { TextField } from './TextField';

/** "keep" preserves a due date that is neither today nor tomorrow (edit screen). */
export type DueOption = 'today' | 'tomorrow' | 'none' | 'keep';

export type TaskFormValues = { title: string; due: DueOption; priority: TaskPriority };

const PRIORITY_OPTIONS = [
  { value: 'low', label: 'Baixa' },
  { value: 'medium', label: 'Média' },
  { value: 'high', label: 'Alta' },
] as const;

type TaskFormFieldsProps = {
  values: TaskFormValues;
  onChange: (next: TaskFormValues) => void;
  message: string | null;
  /** Existing due date that has no shortcut chip; shown as an extra option. */
  keptDueDate?: string;
};

export function TaskFormFields({ values, onChange, message, keptDueDate }: TaskFormFieldsProps) {
  const dueOptions = useMemo(() => {
    const base = [
      { value: 'today', label: 'Hoje' },
      { value: 'tomorrow', label: 'Amanhã' },
      { value: 'none', label: 'Sem prazo' },
    ] as { value: DueOption; label: string }[];
    return keptDueDate
      ? [
          ...base,
          { value: 'keep' as const, label: `Até ${format(parseISO(keptDueDate), 'dd/MM')}` },
        ]
      : base;
  }, [keptDueDate]);

  return (
    <>
      <TextField
        value={values.title}
        onChangeText={(title) => onChange({ ...values, title })}
        placeholder="O que precisa ser feito?"
        accessibilityLabel="Título da tarefa"
      />
      <InlineMessage message={message} />
      <SectionLabel>Prazo (opcional)</SectionLabel>
      <ChipRow
        options={dueOptions}
        selected={values.due}
        onSelect={(due) => onChange({ ...values, due })}
      />
      <SectionLabel>Prioridade</SectionLabel>
      <ChipRow
        options={PRIORITY_OPTIONS}
        selected={values.priority}
        onSelect={(priority) => onChange({ ...values, priority })}
      />
    </>
  );
}
