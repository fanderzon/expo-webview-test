import React from 'react';
import { WebView } from 'react-native-webview';
import { StyleSheet, SafeAreaView } from 'react-native';

import changeBgScript from '../../assets/change-bg.js';
import changeTextScript from '../../assets/change-text.js';

export default function HomeScreen() {
  const htmlFile = require('../../assets/index.html');
  const injectedJavaScript = `
    ${changeBgScript}
    ${changeTextScript}
  `;

  return (
    <SafeAreaView style={styles.container}>
      <WebView
        originWhitelist={['*']}
        source={htmlFile}
        allowFileAccess
        injectedJavaScript={injectedJavaScript}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
