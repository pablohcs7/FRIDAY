import { render, userEvent, waitFor } from '@testing-library/react-native';
import NewTaskScreen from '../app/new';

const mockBack = jest.fn();
const mockCreateTask = jest.fn();
jest.mock('expo-router', () => ({ useRouter: () => ({ back: mockBack }) }));
jest.mock('./tasks', () => ({ createTask: (title: string) => mockCreateTask(title) }));

beforeEach(() => { mockBack.mockReset(); mockCreateTask.mockReset(); });
test('exibe erro de validação e permite corrigir a tarefa', async () => {
  mockCreateTask.mockRejectedValueOnce(new Error('Informe uma tarefa entre 3 e 80 caracteres.')).mockResolvedValueOnce(undefined);
  const view = await render(<NewTaskScreen />);
  const user = userEvent.setup();
  await user.type(view.getByLabelText('Descrição da tarefa'), 'a');
  await user.press(view.getByRole('button', { name: 'Salvar tarefa' }));
  expect(await view.findByRole('alert')).toHaveTextContent('Informe uma tarefa entre 3 e 80 caracteres.');
  expect(mockBack).not.toHaveBeenCalled();
  await user.clear(view.getByLabelText('Descrição da tarefa'));
  await user.type(view.getByLabelText('Descrição da tarefa'), 'Revisar freios');
  await user.press(view.getByRole('button', { name: 'Salvar tarefa' }));
  await waitFor(() => expect(mockBack).toHaveBeenCalledTimes(1));
});
