let express = require("express");
const { insertEnquiry } = require("../controllers/web/userEnquiryController");
let enquiryRoutes = express.Router();

enquiryRoutes.post("/insert-enquiry", insertEnquiry);

module.exports = enquiryRoutes;
