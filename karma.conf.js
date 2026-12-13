process.env.NODE_ENV = 'test';
process.env.BABEL_ENV = 'test';

const path = require('path');
const webpack = require('webpack');

const babelPlugins = [];
try {
  require.resolve('babel-plugin-istanbul');
  babelPlugins.push(['babel-plugin-istanbul', { exclude: ['karma-tests/**', '**/*.spec.js'] }]);
} catch (e) {}

module.exports = function (config) {
  config.set({
    basePath: '',
    frameworks: ['jasmine', 'webpack'],
    files: [
      'karma-tests/**/*.spec.js'
    ],
    preprocessors: {
      'karma-tests/**/*.spec.js': ['webpack']
    },
    webpack: {
      mode: 'development',
      devtool: 'inline-source-map',
      resolve: {
        extensions: ['.js', '.jsx'],
        alias: {
          'react-router-dom': path.resolve(__dirname, 'karma-tests/mocks/react-router-dom.js')
        }
      },
      module: {
        rules: [
          {
            test: /\.(js|jsx)$/,
            exclude: /node_modules/,
            use: {
              loader: 'babel-loader',
              options: {
                presets: ['babel-preset-react-app'],
                plugins: babelPlugins
              }
            }
          },
          {
            test: /\.(css|scss|png|jpg|jpeg|gif|svg)$/,
            use: path.resolve(__dirname, 'karma-tests/mocks/empty-loader.js')
          }
        ]
      },
      plugins: [
        new webpack.DefinePlugin({
          'process.env.NODE_ENV': JSON.stringify('test'),
          'process.env.REACT_APP_GOOGLE_CLIENT_ID': JSON.stringify('test-client-id')
        })
      ]
    },
    webpackMiddleware: {
      stats: 'errors-only'
    },
    reporters: ['spec', 'coverage'],
    coverageReporter: {
      dir: path.join(__dirname, 'coverage-karma'),
      reporters: [
        { type: 'text-summary' },
        { type: 'html', subdir: 'html' }
      ]
    },
    port: 9876,
    colors: true,
    logLevel: config.LOG_INFO,
    autoWatch: false,
    browsers: ['ChromeHeadless'],
    singleRun: true,
    concurrency: Infinity
  });
};
