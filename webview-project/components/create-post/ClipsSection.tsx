import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { MaterialIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { clips } from './data';

export function ClipsSection() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  const styles = StyleSheet.create({
    clipsSection: {
      backgroundColor: theme.secondaryBackground,
      paddingVertical: 20,
      borderBottomWidth: 1,
      borderBottomColor: theme.borderColor,
    },
    clipsHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      marginBottom: 16,
    },
    clipsHeaderLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    clipsTitle: {
      fontSize: 12,
      fontWeight: 'bold',
      textTransform: 'uppercase',
      letterSpacing: 1,
    },
    reorderText: {
      fontSize: 10,
      color: theme.muted,
      backgroundColor: theme.secondaryBorder,
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 999,
      borderWidth: 1,
      borderColor: theme.borderColor,
    },
    clipsList: {
      paddingLeft: 20,
      paddingRight: 5,
    },
    clipItem: {
      width: 112,
      aspectRatio: 16 / 9,
      borderRadius: 8,
      overflow: 'hidden',
      marginRight: 12,
      opacity: 0.6,
    },
    clipItemActive: {
      width: 112,
      aspectRatio: 16 / 9,
      borderRadius: 8,
      overflow: 'hidden',
      marginRight: 12,
      borderWidth: 2,
      borderColor: theme.accent,
    },
    clipImage: {
      width: '100%',
      height: '100%',
    },
    clipNumber: {
      position: 'absolute',
      top: 6,
      left: 6,
      width: 20,
      height: 20,
      borderRadius: 10,
      backgroundColor: 'rgba(0,0,0,0.6)',
      alignItems: 'center',
      justifyContent: 'center',
    },
    clipNumberText: {
      color: 'white',
      fontSize: 10,
      fontWeight: 'bold',
    },
    clipDuration: {
      position: 'absolute',
      bottom: 6,
      right: 6,
      backgroundColor: 'rgba(0,0,0,0.6)',
      paddingHorizontal: 6,
      paddingVertical: 2,
      borderRadius: 4,
    },
    clipDurationText: {
      color: 'white',
      fontSize: 9,
      fontWeight: 'bold',
    },
    addClipButton: {
      width: 112,
      aspectRatio: 16 / 9,
      borderRadius: 8,
      borderWidth: 2,
      borderStyle: 'dashed',
      borderColor: theme.borderColor,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: theme.secondaryBorder,
    },
    addClipButtonInner: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: theme.borderColor,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 6,
    },
    addClipText: {
      fontSize: 10,
      fontWeight: 'bold',
      color: theme.muted,
      textTransform: 'uppercase',
    },
  });

  return (
    <View style={styles.clipsSection}>
      <View style={styles.clipsHeader}>
        <View style={styles.clipsHeaderLeft}>
          <MaterialIcons name="movie-edit" size={20} color={theme.tint} />
          <ThemedText style={styles.clipsTitle}>Selected Clips</ThemedText>
        </View>
        <ThemedText style={styles.reorderText}>Hold to reorder</ThemedText>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.clipsList}>
        {clips.map((clip, index) => (
          <View key={clip.id} style={index === 0 ? styles.clipItemActive : styles.clipItem}>
            <Image source={{ uri: clip.uri }} style={styles.clipImage} />
            <View style={styles.clipNumber}>
              <Text style={styles.clipNumberText}>{index + 1}</Text>
            </View>
            <View style={styles.clipDuration}>
              <Text style={styles.clipDurationText}>{clip.duration}</Text>
            </View>
          </View>
        ))}
        <TouchableOpacity style={styles.addClipButton}>
          <View style={styles.addClipButtonInner}>
            <MaterialIcons name="add" size={24} color={theme.text} />
          </View>
          <Text style={styles.addClipText}>Add Clip</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
