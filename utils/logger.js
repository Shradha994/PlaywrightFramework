/**
 * Logger utility for test execution
 * Provides structured logging with timestamps and log levels
 */

const LOG_LEVELS = {
  INFO: 'INFO',
  DEBUG: 'DEBUG',
  WARN: 'WARN',
  ERROR: 'ERROR',
  SUCCESS: 'SUCCESS'
};

const LOG_COLORS = {
  INFO: '\x1b[36m',      // Cyan
  DEBUG: '\x1b[35m',     // Magenta
  WARN: '\x1b[33m',      // Yellow
  ERROR: '\x1b[31m',     // Red
  SUCCESS: '\x1b[32m',   // Green
  RESET: '\x1b[0m'       // Reset
};

class Logger {
  constructor(label = 'Test') {
    this.label = label;
  }

  getTimestamp() {
    return new Date().toISOString().split('T')[1].substring(0, 12);
  }

  log(level, message, data = '') {
    const timestamp = this.getTimestamp();
    const color = LOG_COLORS[level] || '';
    const reset = LOG_COLORS.RESET;
    const logMessage = `${color}[${timestamp}] [${level}] [${this.label}] ${message}${reset}`;
    
    if (data) {
      console.log(logMessage, data);
    } else {
      console.log(logMessage);
    }
  }

  info(message, data) {
    this.log(LOG_LEVELS.INFO, message, data);
  }

  debug(message, data) {
    this.log(LOG_LEVELS.DEBUG, message, data);
  }

  warn(message, data) {
    this.log(LOG_LEVELS.WARN, message, data);
  }

  error(message, data) {
    this.log(LOG_LEVELS.ERROR, message, data);
  }

  success(message, data) {
    this.log(LOG_LEVELS.SUCCESS, message, data);
  }

  startTest(testName) {
    console.log(`\n${'='.repeat(80)}`);
    this.success(`🧪 Starting Test: ${testName}`);
    console.log(`${'='.repeat(80)}`);
  }

  endTest(testName, status = 'PASSED') {
    const icon = status === 'PASSED' ? '✅' : '❌';
    this.success(`${icon} Test ${status}: ${testName}`);
    console.log(`${'='.repeat(80)}\n`);
  }

  step(stepName) {
    this.info(`📍 ${stepName}`);
  }

  assertion(condition, message) {
    if (condition) {
      this.success(`✓ Assertion passed: ${message}`);
    } else {
      this.error(`✗ Assertion failed: ${message}`);
    }
  }
}

module.exports = { Logger };
