module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    // The "overrides" option is used to apply plugins to specific files or directories.
    overrides: [{
      // This "test" property tells Babel to only apply the following plugins
      // to files within the "./assets" directory.
      "test": "./assets",
      "plugins": [
        ["inline-import", {
          "extensions": [".js"]
        }]
      ]
    }]
  };
};
