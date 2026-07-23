const mongoose = require("mongoose");

// MongoDB Connection Function
const connectDB = async () => {
  try {
    // Connect to MongoDB Atlas
    const connection = await mongoose.connect(
      process.env.MONGO_URI
    );

    console.log("MongoDB Connected Successfully");
    console.log(
      `Host: ${connection.connection.host}`
    );

    console.log(
      `Database Name: ${connection.connection.name}`
    );

    console.log(
      `Connection State: ${connection.connection.readyState}`
    );
  } catch (error) {
    console.log(
      "MongoDB Connection Failed"
    );

    console.log(
      `Error Message: ${error.message}`
    );

    process.exit(1);
  }
};

// Disconnect Database
const disconnectDB = async () => {
  try {
    await mongoose.disconnect();

    console.log(
      "MongoDB Disconnected Successfully"
    );
  } catch (error) {
    console.log(
      `Disconnect Error: ${error.message}`
    );
  }
};

// Check Connection Status
const checkConnection = () => {
  const state = mongoose.connection.readyState;

  switch (state) {
    case 0:
      console.log("Disconnected");
      break;

    case 1:
      console.log("Connected");
      break;

    case 2:
      console.log("Connecting...");
      break;

    case 3:
      console.log("Disconnecting...");
      break;

    default:
      console.log("Unknown State");
  }
};

// Event Listeners
mongoose.connection.on(
  "connected",
  () => {
    console.log(
      "Database connection established"
    );
  }
);

mongoose.connection.on(
  "error",
  (error) => {
    console.log(
      `Database Error: ${error.message}`
    );
  }
);

mongoose.connection.on(
  "disconnected",
  () => {
    console.log(
      "Database connection closed"
    );
  }
);

// Application Shutdown
process.on(
  "SIGINT",
  async () => {
    await disconnectDB();

    console.log(
      "Application terminated"
    );

    process.exit(0);
  }
);

module.exports = connectDB;