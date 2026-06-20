let initData = require("./data.js");
const mongoose = require("mongoose");
const Listing = require("../models/listing.js");

let MONGO_URL = "mongodb://localhost:27017/Air-BNB";

main()
  .then(() => {
    console.log("Connnected to DB");
  })
  .catch((err) => {
    console.log("Connection lost");
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const init = async () => {
  await Listing.deleteMany({});
  initData.data = initData.data.map((obj) => ({
    ...obj,
    owner: "69f85060fe8e1a1be7fb4ab5",
  }));
  await Listing.insertMany(initData.data);
  console.log("Data reinitialized.");
};

init();
