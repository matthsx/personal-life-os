import { describe, expect, it } from '@jest/globals';
import type { Reminder } from '../../../domain/reminder';
import type { Task } from '../../../domain/task';
import { currentWeekDates, nextOccurrenceIso, recurrenceLabel, taskDetail } from '../dates';
import { groupTasks, pickNextThing } from '../selectors';

function task(overrides: Partial<Task>): Task {
  return {
    id: 't',
    title: 'Tarefa',
    dueDate: null,
    priority: 'medium',
    completedAt: null,
    createdAt: '2026-12-01T10:00:00.000Z',
    updatedAt: '2026-12-01T10:00:00.000Z',
    ...overrides,
  };
}

function reminder(overrides: Partial<Reminder>): Reminder {
  return {
    id: 'r',
    title: 'Lembrete',
    remindAt: new Date(2026, 11, 5, 10, 30).toISOString(),
    recurrence: { kind: 'once' },
    status: 'active',
    snoozedUntil: null,
    resolvedAt: null,
    createdAt: '2026-12-01T10:00:00.000Z',
    updatedAt: '2026-12-01T10:00:00.000Z',
    ...overrides,
  };
}

const now = new Date(2026, 11, 5, 9, 0);

describe('groupTasks', () => {
  it('keeps finished tasks out of today and counts those finished today (T2)', () => {
    const doneToday = task({ id: 'a', completedAt: new Date(2026, 11, 5, 8, 12).toISOString() });
    const open = task({ id: 'b', dueDate: '2026-12-05' });
    const undated = task({ id: 'c' });
    const later = task({ id: 'd', dueDate: '2026-12-09' });
    const doneBefore = task({ id: 'e', completedAt: new Date(2026, 11, 1, 8, 0).toISOString() });
    const groups = groupTasks([doneToday, open, undated, later, doneBefore], '2026-12-05');
    expect(groups.today.map((t) => t.id)).toEqual(['b', 'c']);
    expect(groups.doneTodayCount).toBe(1);
    expect(groups.soon.map((t) => t.id)).toEqual(['d']);
    expect(groups.done.map((t) => t.id)).toEqual(['a', 'e']);
  });
});

describe('pickNextThing', () => {
  it('prefers the next reminder of today over tasks', () => {
    const next = pickNextThing([reminder({})], [task({})], now);
    expect(next).toMatchObject({
      kind: 'reminder',
      title: 'Lembrete',
      detail: 'às 10:30 · lembrete',
    });
  });

  it('falls back to the first open task and then to nothing', () => {
    expect(pickNextThing([], [task({ title: 'Pagar conta' })], now)).toMatchObject({
      kind: 'task',
      title: 'Pagar conta',
    });
    expect(pickNextThing([], [], now)).toBeUndefined();
  });

  it('ignores completed reminders', () => {
    expect(pickNextThing([reminder({ status: 'completed' })], [], now)).toBeUndefined();
  });
});

describe('dates', () => {
  it('lists the week Monday first', () => {
    const week = currentWeekDates(now);
    expect(week[0]).toBe('2026-11-30');
    expect(week[6]).toBe('2026-12-06');
  });

  it('moves a past wall-clock time to tomorrow', () => {
    expect(new Date(nextOccurrenceIso(8, 0, now)).getDate()).toBe(6);
    expect(new Date(nextOccurrenceIso(10, 0, now)).getDate()).toBe(5);
  });

  it('describes tasks and recurrences without blame', () => {
    expect(
      taskDetail(task({ priority: 'high', dueDate: '2026-12-05' }), '2026-12-05', '2026-12-06'),
    ).toBe('Prioridade alta · até hoje');
    expect(recurrenceLabel({ kind: 'weekdays', weekdays: [1, 3, 5] })).toBe('Seg · Qua · Sex');
  });
});
