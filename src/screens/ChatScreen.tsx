import { FlatList, StyleSheet, Text, View } from 'react-native';
import { PlaceholderCard } from '../components/PlaceholderCard';
import { ScreenContainer } from '../components/ScreenContainer';
import { theme } from '../constants/theme';
import { useMockData } from '../hooks/useMockData';

interface ChatScreenProps {
  matchName: string;
}

export function ChatScreen({ matchName }: ChatScreenProps) {
  const { messages } = useMockData();

  return (
    <ScreenContainer>
      <PlaceholderCard
        title="ChatScreen"
        subtitle={`Chat placeholder with ${matchName}. Backend messaging to be added later.`}
      />
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View
            style={[
              styles.bubble,
              item.sender === 'me' ? styles.myBubble : styles.theirBubble
            ]}
          >
            <Text>{item.text}</Text>
            <Text style={styles.time}>{item.sentAt}</Text>
          </View>
        )}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: theme.spacing.sm,
    marginTop: theme.spacing.md
  },
  bubble: {
    borderRadius: 12,
    padding: theme.spacing.sm
  },
  myBubble: {
    backgroundColor: '#dff6ff',
    alignSelf: 'flex-end'
  },
  theirBubble: {
    backgroundColor: '#ecf0f3',
    alignSelf: 'flex-start'
  },
  time: {
    color: theme.colors.mutedText,
    marginTop: 4,
    fontSize: 12
  }
});
