import { describe, expect, it } from '@jest/globals';
import type { Recurrence } from '../reminder';
import { nextOccurrenceAfter } from '../recurrence';

const NEW_YORK = 'America/New_York';

describe('nextOccurrenceAfter', () => {
  it('uma vez: devolve o horário se ainda não passou, senão null', () => {
    const once: Recurrence = { kind: 'once' };
    expect(
      nextOccurrenceAfter(once, '2026-12-06T09:00:00.000Z', '2026-12-05T12:00:00.000Z', 'UTC'),
    ).toBe('2026-12-06T09:00:00.000Z');
    expect(
      nextOccurrenceAfter(once, '2026-12-04T09:00:00.000Z', '2026-12-05T12:00:00.000Z', 'UTC'),
    ).toBeNull();
  });

  it('diária: hoje se ainda não passou, senão amanhã; nunca igual a "after"', () => {
    const daily: Recurrence = { kind: 'daily' };
    const anchor = '2026-12-01T09:00:00.000Z';
    expect(nextOccurrenceAfter(daily, anchor, '2026-12-05T08:00:00.000Z', 'UTC')).toBe(
      '2026-12-05T09:00:00.000Z',
    );
    expect(nextOccurrenceAfter(daily, anchor, '2026-12-05T09:00:00.000Z', 'UTC')).toBe(
      '2026-12-06T09:00:00.000Z',
    );
  });

  it('nunca devolve ocorrência antes do início da série', () => {
    const daily: Recurrence = { kind: 'daily' };
    expect(
      nextOccurrenceAfter(daily, '2026-12-10T09:00:00.000Z', '2026-12-05T00:00:00.000Z', 'UTC'),
    ).toBe('2026-12-10T09:00:00.000Z');
  });

  it('dias da semana: pula para o próximo dia escolhido, inclusive na semana seguinte', () => {
    // 2026-12-05 é sábado (6). Série: segunda (1) e quarta (3).
    const weekly: Recurrence = { kind: 'weekdays', weekdays: [1, 3] };
    const anchor = '2026-11-02T09:00:00.000Z';
    expect(nextOccurrenceAfter(weekly, anchor, '2026-12-05T12:00:00.000Z', 'UTC')).toBe(
      '2026-12-07T09:00:00.000Z',
    );
    expect(nextOccurrenceAfter(weekly, anchor, '2026-12-07T09:00:00.000Z', 'UTC')).toBe(
      '2026-12-09T09:00:00.000Z',
    );
    expect(nextOccurrenceAfter(weekly, anchor, '2026-12-09T09:00:00.000Z', 'UTC')).toBe(
      '2026-12-14T09:00:00.000Z',
    );
  });

  it('respeita o fuso: o dia da semana é o do relógio local', () => {
    // 2026-12-07T01:00Z ainda é domingo 20h em Nova York; a série é "segunda 09:00 local".
    const weekly: Recurrence = { kind: 'weekdays', weekdays: [1] };
    const anchor = '2026-11-02T14:00:00.000Z'; // segunda 09:00 em Nova York (EST)
    expect(nextOccurrenceAfter(weekly, anchor, '2026-12-07T01:00:00.000Z', NEW_YORK)).toBe(
      '2026-12-07T14:00:00.000Z',
    );
  });

  it('horário de verão: a série mantém 09:00 local ao entrar e sair do horário de verão', () => {
    const daily: Recurrence = { kind: 'daily' };
    const anchor = '2026-03-07T14:00:00.000Z'; // 09:00 EST
    // 2026-03-08 começa o horário de verão nos EUA (09:00 EDT = 13:00Z)
    expect(nextOccurrenceAfter(daily, anchor, '2026-03-07T14:00:00.000Z', NEW_YORK)).toBe(
      '2026-03-08T13:00:00.000Z',
    );
    const summerAnchor = '2026-10-31T13:00:00.000Z'; // 09:00 EDT
    // 2026-11-01 termina o horário de verão (09:00 EST = 14:00Z)
    expect(nextOccurrenceAfter(daily, summerAnchor, '2026-10-31T13:00:00.000Z', NEW_YORK)).toBe(
      '2026-11-01T14:00:00.000Z',
    );
  });

  it('horário que não existe no início do horário de verão ainda cai no mesmo dia', () => {
    const daily: Recurrence = { kind: 'daily' };
    const anchor = '2026-03-07T07:30:00.000Z'; // 02:30 EST
    const gapDay = nextOccurrenceAfter(daily, anchor, '2026-03-07T07:30:00.000Z', NEW_YORK);
    expect(gapDay?.slice(0, 10)).toBe('2026-03-08');
    expect(nextOccurrenceAfter(daily, anchor, gapDay ?? '', NEW_YORK)).toBe(
      '2026-03-09T06:30:00.000Z', // 02:30 EDT
    );
  });
});
