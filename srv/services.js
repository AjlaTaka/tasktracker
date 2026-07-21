const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {
  const { Tasks } = this.entities;

  // Business rule: auto-set default status and validate due date on create
  this.before('CREATE', Tasks, (req) => {
    if (!req.data.status) {
      req.data.status = 'Open';
    }
    if (req.data.dueDate && new Date(req.data.dueDate) < new Date()) {
      req.error(400, 'Due date cannot be in the past');
    }
  });
});