const enquiryModel = require("../../models/enquiryMoidel");

let insertEnquiry = (req, res) => {
  let { sName, sEmail, sPhone, sMessage } = req.body;

  //   console.log(sName, sEmail, sPhone, sMessage);

  let enquiryData = new enquiryModel({
    name: sName,
    email: sEmail,
    phone: sPhone,
    message: sMessage,
  });

  enquiryData
    .save()
    .then(() => {
      res.send({
        status: 1,
        message: "Enquiry saved successfully",
        enquiryData,
      });
    })
    .catch((err) => {
      res.send({
        status: 0,
        message: "Error whule saving enquiry",
        error: err,
      });
    });
};

module.exports = { insertEnquiry };
