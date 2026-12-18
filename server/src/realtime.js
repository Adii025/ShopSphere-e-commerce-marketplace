const EventEmitter = require('events');

const adminBus = new EventEmitter();
adminBus.setMaxListeners(100);

function emitAdminEvent(type, payload = {}) {
  adminBus.emit('event', {
    type,
    payload,
    timestamp: new Date().toISOString(),
  });
}

module.exports = { adminBus, emitAdminEvent };
