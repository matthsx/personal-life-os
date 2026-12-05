/** Local example data for the visual base (I-1). Replaced by repositories once the data layer lands. */

export type SampleTask = {
  id: string;
  title: string;
  detail: string;
  isDone: boolean;
};

export type SampleReminder = {
  id: string;
  time: string;
  title: string;
  detail: string;
};

export type SampleHabit = {
  id: string;
  icon: string;
  name: string;
  /** Seven entries, Monday to Sunday; false means "no record", never a failure. */
  weekRecords: boolean[];
};

export const sampleNextThing = { title: 'Ligar para a clínica', detail: 'às 10:30 · lembrete' };

export const sampleTasks: SampleTask[] = [
  {
    id: 't1',
    title: 'Responder e-mail do contador',
    detail: 'Prioridade alta · até hoje',
    isDone: false,
  },
  { id: 't2', title: 'Separar roupas para lavar', detail: 'Prioridade média', isDone: false },
  { id: 't3', title: 'Pagar conta de luz', detail: 'Prioridade média · até amanhã', isDone: false },
  { id: 't4', title: 'Tomar café da manhã', detail: 'Concluída às 08:12', isDone: true },
];

export const sampleReminders: SampleReminder[] = [
  { id: 'r1', time: '10:30', title: 'Ligar para a clínica', detail: 'Uma vez · Adiar · Dispensar' },
  { id: 'r2', time: '14:00', title: 'Tomar água', detail: 'Todos os dias' },
  { id: 'r3', time: '19:30', title: 'Alongar', detail: 'Seg · Qua · Sex' },
];

export const sampleHabits: SampleHabit[] = [
  {
    id: 'h1',
    icon: '💧',
    name: 'Beber água',
    weekRecords: [true, true, false, true, false, false, false],
  },
  {
    id: 'h2',
    icon: '🚶',
    name: 'Caminhar',
    weekRecords: [false, true, false, false, false, false, false],
  },
  {
    id: 'h3',
    icon: '📖',
    name: 'Ler',
    weekRecords: [false, false, false, false, false, false, false],
  },
];

export const sampleInbox: string[] = [
  'Comprar pilhas',
  'Ideia: organizar fotos do celular',
  'Agendar dentista',
];
