import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  return <SafeAreaProvider><Stack screenOptions={{ headerStyle: { backgroundColor: '#152e35' }, headerTintColor: '#fff', contentStyle: { backgroundColor: '#f3f6f5' } }}><Stack.Screen name="index" options={{ title: 'Oficina · tarefas' }} /><Stack.Screen name="new" options={{ title: 'Nova tarefa' }} /><Stack.Screen name="task/[id]" options={{ title: 'Detalhe da tarefa' }} /></Stack></SafeAreaProvider>;
}
