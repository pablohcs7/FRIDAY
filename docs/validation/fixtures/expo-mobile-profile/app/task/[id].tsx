import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { getTask, removeTask, setTaskStatus, type Task } from '../../src/tasks';

export default function TaskDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const taskId = Number(id);
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const refresh = useCallback(async () => { try { setTask(await getTask(taskId)); setError(null); } catch { setError('Não foi possível carregar a tarefa.'); } finally { setLoading(false); } }, [taskId]);
  useFocusEffect(useCallback(() => { void refresh(); }, [refresh]));
  async function toggle() { if (!task) return; try { await setTaskStatus(task.id, task.status === 'done' ? 'pending' : 'done'); await refresh(); } catch { setError('Não foi possível alterar o estado.'); } }
  function confirmRemoval() { if (!task) return; Alert.alert('Remover tarefa?', task.title, [{ text: 'Cancelar', style: 'cancel' }, { text: 'Remover', style: 'destructive', onPress: () => { void removeTask(task.id).then(() => router.back()).catch(() => setError('Não foi possível remover.')); } }]); }
  return <View style={styles.page}>{loading ? <ActivityIndicator /> : task ? <><Text style={styles.heading}>{task.title}</Text><Text>Estado: {task.status === 'done' ? 'Concluída' : 'Pendente'}</Text><Pressable accessibilityRole="button" onPress={() => void toggle()} style={styles.button}><Text style={styles.buttonText}>{task.status === 'done' ? 'Marcar pendente' : 'Marcar concluída'}</Text></Pressable><Pressable accessibilityRole="button" onPress={confirmRemoval} style={styles.remove}><Text>Remover tarefa</Text></Pressable></> : !error ? <Text>Tarefa não encontrada.</Text> : null}{error && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}</View>;
}
const styles = StyleSheet.create({ page: { flex: 1, padding: 20, gap: 16 }, heading: { fontSize: 25, fontWeight: '700', color: '#152e35' }, button: { backgroundColor: '#087a70', borderRadius: 8, padding: 16, alignItems: 'center' }, buttonText: { color: '#fff', fontWeight: '700' }, remove: { padding: 16, alignItems: 'center' }, error: { color: '#a83232' } });
