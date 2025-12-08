const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Add .js to the asset extensions
config.resolver.assetExts.push('js');

module.exports = config;
