let express = require("express");
const {
  insertEnquiry,
  enquiryList,
} = require("../controllers/web/userEnquiryController");
let enquiryRoutes = express.Router();

enquiryRoutes.post("/insert-enquiry", insertEnquiry);
enquiryRoutes.get("/enquiry-list", enquiryList);

module.exports = enquiryRoutes;
