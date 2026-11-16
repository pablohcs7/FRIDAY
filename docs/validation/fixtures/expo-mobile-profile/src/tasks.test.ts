import { createTask, getTask, listTasks, removeTask, setTaskStatus, validateTitle } from './tasks';

const mockRows: Array<{ id: number; title: string; status: 'pending' | 'done' }> = [];
let mockNextId = 1;
jest.mock('expo-sqlite', () => ({ openDatabaseAsync: async () => ({
  execAsync: async () => undefined,
  getAllAsync: async (_sql: string, status?: 'pending' | 'done') => mockRows.filter((row) => !status || row.status === status).slice().reverse(),
  getFirstAsync: async (_sql: string, id: number) => mockRows.find((row) => row.id === id) ?? null,
  runAsync: async (sql: string, ...args: unknown[]) => {
    if (sql.startsWith('INSERT')) mockRows.push({ id: mockNextId++, title: args[0] as string, status: 'pending' });
    if (sql.startsWith('UPDATE')) { const row = mockRows.find((item) => item.id === args[1]); if (row) row.status = args[0] as 'pending' | 'done'; }
    if (sql.startsWith('DELETE')) { const index = mockRows.findIndex((item) => item.id === args[0]); if (index >= 0) mockRows.splice(index, 1); }
  }
}) }));

beforeEach(() => { mockRows.length = 0; mockNextId = 1; });
test('valida descrição e impede registro vazio', async () => {
  expect(validateTitle('  Revisar freios  ')).toBe('Revisar freios');
  expect(() => validateTitle('  ')).toThrow();
  await expect(createTask('a')).rejects.toThrow();
  expect(mockRows).toHaveLength(0);
});
test('cria, filtra, alterna estado, relê e remove', async () => {
  await createTask('Revisar freios');
  await createTask('Trocar pneu');
  expect((await listTasks()).map((task) => task.title)).toEqual(['Trocar pneu', 'Revisar freios']);
  await setTaskStatus(1, 'done');
  expect((await listTasks('done')).map((task) => task.id)).toEqual([1]);
  expect((await getTask(1))?.status).toBe('done');
  await removeTask(1);
  expect(await getTask(1)).toBeNull();
});
