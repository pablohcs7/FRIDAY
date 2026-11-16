import { Link, useFocusEffect } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { listTasks, type Task, type TaskStatus } from '../src/tasks';

type Filter = 'all' | TaskStatus;
export default function TaskListScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<Filter>('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const requestId = useRef(0);
  const refresh = useCallback(async (next: Filter) => {
    const current = ++requestId.current;
    setLoading(true);
    try {
      const result = await listTasks(next === 'all' ? undefined : next);
      if (current === requestId.current) { setTasks(result); setError(null); }
    } catch { if (current === requestId.current) setError('Não foi possível carregar as tarefas.'); }
    finally { if (current === requestId.current) setLoading(false); }
  }, []);
  useFocusEffect(useCallback(() => { void refresh(filter); return () => { requestId.current += 1; }; }, [filter, refresh]));
  return <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.page}>
    <Text style={styles.heading}>Tarefas da oficina</Text>
    <Text style={styles.description}>Lista fictícia salva neste aparelho.</Text>
    <Link href="/new" asChild><Pressable accessibilityRole="button" style={styles.primary}><Text style={styles.primaryText}>Criar tarefa</Text></Pressable></Link>
    <View style={styles.filters}>{(['all', 'pending', 'done'] as const).map((value) => <Pressable key={value} accessibilityRole="button" accessibilityState={{ selected: filter === value }} onPress={() => setFilter(value)} style={[styles.filter, filter === value && styles.selected]}><Text>{value === 'all' ? 'Todas' : value === 'pending' ? 'Pendentes' : 'Concluídas'}</Text></Pressable>)}</View>
    {loading ? <ActivityIndicator accessibilityLabel="Carregando tarefas" /> : error ? <><Text accessibilityRole="alert">{error}</Text><Pressable onPress={() => void refresh(filter)} accessibilityRole="button"><Text>Tentar novamente</Text></Pressable></> : tasks.length === 0 ? <Text>Nenhuma tarefa neste filtro.</Text> : tasks.map((task) => <Link key={task.id} href={{ pathname: '/task/[id]', params: { id: String(task.id) } }} asChild><Pressable accessibilityRole="button" style={styles.card}><Text style={styles.taskTitle}>{task.title}</Text><Text>{task.status === 'done' ? 'Concluída' : 'Pendente'} · Abrir</Text></Pressable></Link>)}
  </ScrollView>;
}
const styles = StyleSheet.create({ page: { padding: 20, gap: 16 }, heading: { fontSize: 26, fontWeight: '700', color: '#152e35' }, description: { color: '#45565a' }, primary: { backgroundColor: '#087a70', padding: 16, borderRadius: 10, alignItems: 'center' }, primaryText: { color: '#fff', fontWeight: '700' }, filters: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' }, filter: { padding: 10, backgroundColor: '#e5ebea', borderRadius: 8 }, selected: { backgroundColor: '#a4dad0' }, card: { backgroundColor: '#fff', borderRadius: 10, padding: 16, gap: 5 }, taskTitle: { fontSize: 18, fontWeight: '600', color: '#152e35' } });
