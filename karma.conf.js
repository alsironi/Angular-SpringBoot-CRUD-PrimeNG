module.exports = function (config) {
  config.set({
    frameworks: ['jasmine', '@angular-devkit/build-angular'],
    reporters: ['progress', 'coverage'],
    coverageReporter: {
      dir: require('path').join(__dirname, './coverage'),
      reporters: [{ type: 'html' }, { type: 'text-summary' }],
      check: { global: { statements: 90, branches: 85, functions: 90, lines: 90 } }
    },
    browsers: ['ChromeHeadless'],
    singleRun: true
  });
};
