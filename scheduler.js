const createLogger = require("./logger");

const log = createLogger();

log("scheduler.js started");

function scheduleTask(name, interval, task) {
  log(`task "${name}" scheduled every ${interval}ms`);

  return setInterval(() => {
    log(`task "${name}" tick`);
    task();
  }, interval);
}

const runningTask = scheduleTask("running", 10000, () => {
  log("running");
});

module.exports = {
  scheduleTask,
  runningTask
};
