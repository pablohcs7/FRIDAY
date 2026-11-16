import { useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput } from 'react-native';
import { createTask } from '../src/tasks';

export default function NewTaskScreen() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  async function save() {
    if (saving) return;
    setSaving(true);
    try { await createTask(title); setError(null); router.back(); }
    catch (cause) { setError(cause instanceof Error ? cause.message : 'Não foi possível salvar.'); }
    finally { setSaving(false); }
  }
  return <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.page}>
    <Text style={styles.label}>Descrição da tarefa</Text><TextInput accessibilityLabel="Descrição da tarefa" value={title} onChangeText={setTitle} maxLength={80} autoFocus returnKeyType="done" onSubmitEditing={() => void save()} style={styles.input} />
    {error && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
    <Pressable accessibilityRole="button" accessibilityState={{ disabled: saving }} disabled={saving} onPress={() => void save()} style={styles.button}><Text style={styles.buttonText}>{saving ? 'Salvando…' : 'Salvar tarefa'}</Text></Pressable>
  </KeyboardAvoidingView>;
}
const styles = StyleSheet.create({ page: { flex: 1, padding: 20, gap: 14 }, label: { fontSize: 16, fontWeight: '600' }, input: { borderWidth: 1, borderColor: '#879b9a', borderRadius: 8, padding: 14, backgroundColor: '#fff', fontSize: 17 }, error: { color: '#a83232' }, button: { backgroundColor: '#087a70', borderRadius: 8, padding: 16, alignItems: 'center' }, buttonText: { color: '#fff', fontWeight: '700' } });
