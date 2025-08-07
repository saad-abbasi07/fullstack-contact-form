const recordsModel = require('../../models/recordsModel');

const recordsInsert = (req, res) => {
  const { name, email, message } = req.body;

  const newRecord = new recordsModel({ name, email, message });

  newRecord.save()
    .then(() => {
      res.send({
        status: 1,
        msg: "Record inserted successfully"
      });
    })
    .catch((err) => {
      res.send({
        status: 0,
        msg: "Record not saved",
        error: err
      });
    });
};

 const recordList = async (req , res) =>{
  const records = await recordsModel.find();
  res.send({
    status : 0,
    records: records
  })
 }

module.exports = { recordsInsert , recordList };
