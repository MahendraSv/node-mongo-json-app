
const Joi = require("joi");

const recordSchema = Joi.object({
  name: Joi.string().min(3).required(),
  type: Joi.string().valid("temperature", "humidity", "pressure").required(),
  data: Joi.object({
    deviceId: Joi.string().required(),
    value: Joi.number().required(),
    location: Joi.string().required()
  }).required()
});

module.exports = { recordSchema };
