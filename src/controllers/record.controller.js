
const Record = require("../models/record.model");
const { recordSchema } = require("../validators/record.validator");

exports.createRecord = async (req, res, next) => {
  try {
    const { error } = recordSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        message: error.details[0].message
      });
    }

    const record = new Record(req.body);

    const saved = await record.save();

    res.status(201).json(saved);
  } catch (err) {
    next(err);
  }
};
