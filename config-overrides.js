module.exports = function override(config) {
  // Les source maps de @antv/* référencent des fichiers .ts absents du package npm
  config.ignoreWarnings = [
    ...(config.ignoreWarnings || []),
    {
      module: /node_modules[\\/]@antv[\\/]/,
      message: /Failed to parse source map/,
    },
  ]
  return config
}
