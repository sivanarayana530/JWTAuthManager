const { constants } = require("../constants");

const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode ? res.statusCode : 500;
  console.log(err);
  res.status(statusCode);

  switch (statusCode) {
    case constants.NOT_FOUND:
      res.json({ message: "Not found" });
      break;
    case constants.SERVER_ERROR:
      res.json({ message: "Internal server error" });
      break;
    case constants.VALIDATION_ERROR:
      res.json({ message: "Bad request" });
      break;
    default:
      res.json({ message: err.message });
      break;
  }
};

// ✅ Export must be **outside** the function block
module.exports = errorHandler;
