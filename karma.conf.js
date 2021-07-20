module.exports = function (config) {
  config.set({
    frameworks: ['jasmine', '@angular-devkit/build-angular'],
    reporters: ['progress', 'coverage'],
    coverageReporter: {
      dir: require('path').join(__dirname, './coverage'),
      reporters: [{ type: 'html' }, { type: 'text-summary' }],
      check: { global: { statements: 82, branches: 77, functions: 82, lines: 82 } }
    },
    browsers: ['ChromeHeadless'],
    singleRun: true
  });
};
