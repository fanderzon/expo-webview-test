import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { MaterialIcons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export function Header() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  const styles = StyleSheet.create({
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      paddingTop: 50,
      paddingBottom: 12,
      borderBottomWidth: 1,
      borderBottomColor: theme.borderColor,
      backgroundColor: theme.background,
    },
    headerTitle: {
      fontSize: 16,
      fontWeight: 'bold',
    },
    postButton: {
      backgroundColor: theme.accent,
      paddingHorizontal: 20,
      paddingVertical: 6,
      borderRadius: 999,
    },
    postButtonText: {
      color: 'white',
      fontWeight: 'bold',
      fontSize: 14,
    },
  });

  return (
    <View style={styles.header}>
      <TouchableOpacity>
        <MaterialIcons name="close" size={24} color={theme.text} />
      </TouchableOpacity>
      <ThemedText style={styles.headerTitle}>Create New Post</ThemedText>
      <TouchableOpacity style={styles.postButton}>
        <Text style={styles.postButtonText}>Post</Text>
      </TouchableOpacity>
    </View>
  );
}
