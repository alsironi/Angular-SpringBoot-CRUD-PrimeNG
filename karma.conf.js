module.exports = function (config) {
  config.set({
    frameworks: ['jasmine', '@angular-devkit/build-angular'],
    reporters: ['progress', 'coverage'],
    coverageReporter: {
      dir: require('path').join(__dirname, './coverage'),
      reporters: [{ type: 'html' }, { type: 'text-summary' }],
      check: { global: { statements: 92, branches: 87, functions: 92, lines: 92 } }
    },
    browsers: ['ChromeHeadless'],
    singleRun: true
  });
};
