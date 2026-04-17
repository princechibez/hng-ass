const uuid = require("uuid");

const generateUUID_v7 = () => {
  return uuid.v7();
};

module.exports = generateUUID_v7;
