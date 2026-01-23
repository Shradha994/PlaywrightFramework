module.exports = {
  default: {
    require: ['Feature/Step_Definitions/**/*.js'],
    format: ['progress-bar', 'json:test-results/cucumber-report.json'],
    formatOptions: { snippetInterface: 'async-await' },
    parallel: 1
  }
};
