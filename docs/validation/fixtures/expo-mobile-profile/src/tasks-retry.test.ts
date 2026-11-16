import { listTasks } from './tasks';

const mockOpenDatabase = jest.fn();
jest.mock('expo-sqlite', () => ({ openDatabaseAsync: (...args: unknown[]) => mockOpenDatabase(...args) }));

test('recupera abertura transitória do SQLite sem reiniciar o processo', async () => {
  mockOpenDatabase.mockRejectedValueOnce(new Error('Falha transitória')).mockResolvedValueOnce({
    execAsync: async () => undefined,
    getAllAsync: async () => [{ id: 1, title: 'Revisar', status: 'pending' }],
  });
  await expect(listTasks()).rejects.toThrow('Falha transitória');
  await expect(listTasks()).resolves.toEqual([{ id: 1, title: 'Revisar', status: 'pending' }]);
  expect(mockOpenDatabase).toHaveBeenCalledTimes(2);
});
