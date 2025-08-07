const express = require("express");
const { recordsInsert, recordList } = require("../../controllers/web/AllRecordsControllers");
const app = express();
const recordsRouter = express.Router();

recordsRouter.post("/insert" , recordsInsert);
recordsRouter.get("/view" , recordList);
module.exports = recordsRouter;
