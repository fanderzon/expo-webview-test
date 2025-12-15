import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { MaterialIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { clips } from './data';

export function ImagePreview() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  const styles = StyleSheet.create({
    imagePreviewContainer: {
      width: '100%',
      aspectRatio: 16 / 9,
      backgroundColor: 'black',
    },
    imagePreview: {
      width: '100%',
      height: '100%',
    },
    overlay: {
      ...StyleSheet.absoluteFillObject,
      justifyContent: 'space-between',
      padding: 16,
    },
    clipIndicator: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: 'rgba(0,0,0,0.4)',
      borderRadius: 999,
      paddingHorizontal: 12,
      paddingVertical: 6,
      alignSelf: 'flex-start',
    },
    liveDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: theme.accent,
      marginRight: 8,
    },
    clipText: {
      color: 'white',
      fontSize: 12,
      fontWeight: 'bold',
    },
    clipTextSecondary: {
      color: theme.secondaryText,
      fontWeight: 'normal',
    },
    playButton: {
      width: 56,
      height: 56,
      borderRadius: 28,
      backgroundColor: 'rgba(255,255,255,0.2)',
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'center',
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.3)',
    },
    actionButtons: {
      flexDirection: 'row',
      gap: 8,
      alignSelf: 'flex-end',
    },
    cropButton: {
      backgroundColor: 'rgba(0,0,0,0.6)',
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 999,
      borderWidth: 1,
      borderColor: theme.borderColor,
      gap: 4,
    },
    editButton: {
      backgroundColor: theme.accent,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 999,
      borderWidth: 1,
      borderColor: theme.borderColor,
      gap: 4,
    },
    actionButtonText: {
      color: 'white',
      fontSize: 12,
      fontWeight: 'bold',
      textTransform: 'uppercase',
    },
  });

  return (
    <View style={styles.imagePreviewContainer}>
      <Image
        source={{
          uri: clips[0].uri,
        }}
        style={styles.imagePreview}
      />
      <View style={styles.overlay}>
        <View style={styles.clipIndicator}>
          <View style={styles.liveDot} />
          <Text style={styles.clipText}>
            Clip 1 <Text style={styles.clipTextSecondary}>of {clips.length}</Text>
          </Text>
        </View>
        <View style={styles.playButton}>
          <MaterialIcons name="play-arrow" size={32} color="white" style={{ marginLeft: 4 }} />
        </View>
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.cropButton}>
            <MaterialIcons name="crop" size={16} color="white" />
            <Text style={styles.actionButtonText}>Crop</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.editButton}>
            <MaterialIcons name="edit" size={16} color="white" />
            <Text style={styles.actionButtonText}>Edit</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
