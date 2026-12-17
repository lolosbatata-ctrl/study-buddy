import { useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import MessageBubble from '@/components/MessageBubble';
import { askModel, Message } from '@/lib/ai';

const MODES = [
  {
    label: 'Explain',
    prompt: 'You are a patient tutor. Explain simply, with a short example. Answer in 5 sentences maximum.',
  },
  {
    label: 'Quiz me',
    prompt: 'You are a tutor. Ask the student one short question about the topic, then wait for the answer and correct it kindly.',
  },
  {
    label: 'Fix my code',
    prompt: 'You are a programming tutor. Find the bug in the code the student sends, explain it in one or two sentences, then show the corrected code.',
  },
  {
    label: 'Revision plan',
    prompt: 'You are a study coach. The student gives you a topic or an exam. Write a revision plan in 5 short numbered steps, each with a time in minutes, and end with one question to test themselves.',
  },
];

export default function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState('');
  const [mode, setMode] = useState(MODES[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function send() {
    if (text.trim() === '' || loading) return;

    const userMessage: Message = { id: Date.now().toString(), role: 'user', content: text.trim() };
    const history = [...messages, userMessage];

    setMessages(history);
    setText('');
    setError('');
    setLoading(true);

    try {
      const answer = await askModel(mode.prompt, history);
      const assistantMessage: Message = { id: Date.now().toString() + '-a', role: 'assistant', content: answer };
      setMessages([...history, assistantMessage]);
    } catch {
      setError('Cannot reach LM Studio. Is the server started, with a model loaded?');
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.screen}>
      <View style={styles.modes}>
        {MODES.map((item) => (
          <Pressable key={item.label} style={[styles.mode, item.label === mode.label && styles.modeActive]} onPress={() => setMode(item)}>
            <Text style={item.label === mode.label ? styles.modeTextActive : styles.modeText}>{item.label}</Text>
          </Pressable>
        ))}
      </View>
      {messages.length > 0 && (
        <Pressable disabled={loading} onPress={() => { setMessages([]); setError(''); }}>
          <Text style={styles.clear}>Clear</Text>
        </Pressable>
      )}
      <FlatList
        style={styles.list}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MessageBubble message={item} />}
        ListEmptyComponent={<Text style={styles.empty}>Ask me anything about your courses.</Text>}
      />

      {loading && (
        <View style={styles.status}>
          <ActivityIndicator />
          <Text style={styles.statusText}>Thinking…</Text>
        </View>
      )}
      {error !== '' && <Text style={styles.error}>{error}</Text>}

      <View style={styles.inputRow}>
        <TextInput style={styles.input} placeholder="Type your question" value={text} onChangeText={setText} multiline />
        <Pressable
          style={[styles.send, (loading || text.trim() === '') && styles.sendDisabled]}
          onPress={send}
          disabled={loading || text.trim() === ''}
        >
          <Text style={styles.sendText}>Send</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, backgroundColor: '#f3f4f6' },
  modes: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  mode: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 99, borderWidth: 1, borderColor: '#d1d5db', backgroundColor: '#ffffff' },
  modeActive: { backgroundColor: '#111827', borderColor: '#111827' },
  modeText: { color: '#111827' },
  modeTextActive: { color: '#ffffff' },
  clear: { color: '#b91c1c', textAlign: 'right', marginBottom: 8 },
  list: { flex: 1 },
  empty: { color: '#6b7280', textAlign: 'center', marginTop: 40 },
  status: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  statusText: { color: '#6b7280' },
  error: { color: '#b91c1c', marginBottom: 8 },
  inputRow: { flexDirection: 'row', gap: 8, alignItems: 'flex-end' },
  input: { flex: 1, backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8, padding: 12, fontSize: 16, maxHeight: 120 },
  send: { backgroundColor: '#2563eb', borderRadius: 8, paddingVertical: 14, paddingHorizontal: 16 },
  sendDisabled: { opacity: 0.4 },
  sendText: { color: '#ffffff', fontWeight: '600' },
});
