let express = require("express");
let mongoose = require("mongoose");
const enquiryRoutes = require("./App/routes/enquiryRoutes");
require("dotenv").config();
let app = express();

app.use(express.json());

app.use("/api/web/enquiry", enquiryRoutes);

//connect to mongoDB
mongoose
  .connect(process.env.DBURL)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(process.env.PORT || "3000", () => {
      console.log("Serber is running");
    });
  })
  .catch((err) => {
    console.log(err);
  });
