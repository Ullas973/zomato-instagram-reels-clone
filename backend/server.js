require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/db/db");

connectDB(); //required and called the function in server file

app.listen(3000, () => {
  console.log("server is running in the port 3000");
});
