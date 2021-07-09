module.exports = function (config) {
  config.set({
    frameworks: ['jasmine', '@angular-devkit/build-angular'],
    reporters: ['progress', 'coverage'],
    coverageReporter: {
      dir: require('path').join(__dirname, './coverage'),
      reporters: [{ type: 'html' }, { type: 'text-summary' }],
      check: { global: { statements: 80, branches: 75, functions: 80, lines: 80 } }
    },
    browsers: ['ChromeHeadless'],
    singleRun: true
  });
};
