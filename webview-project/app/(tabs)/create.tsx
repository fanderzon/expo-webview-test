import { ClipsSection } from '@/components/create-post/ClipsSection';
import { FormSection } from '@/components/create-post/FormSection';
import { Header } from '@/components/create-post/Header';
import { ImagePreview } from '@/components/create-post/ImagePreview';
import { ThemedView } from '@/components/themed-view';
import { ScrollView, StyleSheet } from 'react-native';

export default function CreatePostScreen() {
  return (
    <ThemedView style={styles.container}>
      <Header />
      <ScrollView style={styles.scrollView}>
        <ImagePreview />
        <ClipsSection />
        <FormSection />
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
});
