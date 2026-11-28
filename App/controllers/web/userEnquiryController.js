const enquiryModel = require("../../models/enquiryMoidel");

let insertEnquiry = (req, res) => {
  let { name, email, phone, message } = req.body;

  //   console.log(sName, sEmail, sPhone, sMessage);

  let enquiryData = new enquiryModel({
    name,
    email,
    phone,
    message,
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

let enquiryList = async (req, res) => {
  let enquiryListData = await enquiryModel.find();
  //   res.send({
  //     status: 1,
  //     message: "Enquiry list fetched",
  //     data: enquiryListData,
  //   });

  res.status(200).json({
    status: 1,
    message: "Enquiry list fetched",
    data: enquiryListData,
  });
};

module.exports = { insertEnquiry, enquiryList };
