import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { MaterialIcons } from '@expo/vector-icons';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';

export function FormSection() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  const styles = StyleSheet.create({
    form: {
      padding: 20,
    },
    captionInput: {
      backgroundColor: theme.secondaryBackground,
      borderWidth: 1,
      borderRadius: 12,
      padding: 16,
      textAlignVertical: 'top',
      height: 128,
      fontSize: 14,
    },
    captionActions: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
      gap: 8,
      marginTop: -40,
      paddingRight: 16,
      paddingBottom: 10,
    },
    options: {
      marginTop: 24,
      backgroundColor: theme.secondaryBackground,
      borderRadius: 12,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: theme.borderColor,
    },
    option: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 16,
      gap: 16,
      borderBottomWidth: 1,
      borderBottomColor: theme.borderColor,
    },
    optionIcon: {
      width: 36,
      height: 36,
      borderRadius: 18,
      alignItems: 'center',
      justifyContent: 'center',
    },
    optionText: {
      flex: 1,
    },
    optionSubtitle: {
      fontSize: 12,
      color: theme.muted,
    },
  });
  return (
    <View style={styles.form}>
      <TextInput
        style={[styles.captionInput, { color: theme.text, borderColor: theme.icon }]}
        placeholder="Write a caption... Use #tags to reach more people!"
        placeholderTextColor={theme.icon}
        multiline
      />
      <View style={styles.captionActions}>
        <TouchableOpacity>
          <MaterialIcons name="tag" size={20} color={theme.icon} />
        </TouchableOpacity>
        <TouchableOpacity>
          <MaterialIcons name="alternate-email" size={20} color={theme.icon} />
        </TouchableOpacity>
      </View>
      <View style={styles.options}>
        <TouchableOpacity style={styles.option}>
          <View style={[styles.optionIcon, { backgroundColor: `${theme.accent}1A` }]}>
            <MaterialIcons name="person-add" size={20} color={theme.accent} />
          </View>
          <View style={styles.optionText}>
            <ThemedText>Tag People</ThemedText>
            <ThemedText style={styles.optionSubtitle}>Identify players in this video</ThemedText>
          </View>
          <MaterialIcons name="chevron-right" size={20} color={theme.icon} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.option}>
          <View style={[styles.optionIcon, { backgroundColor: '#4CAF501A' }]}>
            <MaterialIcons name="location-on" size={20} color="#4CAF50" />
          </View>
          <View style={styles.optionText}>
            <ThemedText>Add Location</ThemedText>
            <ThemedText style={styles.optionSubtitle}>Add stadium or city</ThemedText>
          </View>
          <MaterialIcons name="chevron-right" size={20} color={theme.icon} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.option}>
          <View style={[styles.optionIcon, { backgroundColor: '#F443361A' }]}>
            <MaterialIcons name="music-note" size={20} color="#F44336" />
          </View>
          <View style={styles.optionText}>
            <ThemedText>Add Sound</ThemedText>
            <ThemedText style={styles.optionSubtitle}>Original Audio</ThemedText>
          </View>
          <MaterialIcons name="chevron-right" size={20} color={theme.icon} />
        </TouchableOpacity>
      </View>
    </View>
  );
}
