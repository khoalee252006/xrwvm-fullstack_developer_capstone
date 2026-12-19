// Local development helper: starts an in-memory MongoDB (no Docker needed)
// and then launches the Express API (app.js) against it.
const { MongoMemoryServer } = require('mongodb-memory-server');

(async () => {
  const mongod = await MongoMemoryServer.create();
  process.env.MONGO_URL = mongod.getUri();
  console.log('In-memory MongoDB started at ' + process.env.MONGO_URL);
  require('./app');
})();
