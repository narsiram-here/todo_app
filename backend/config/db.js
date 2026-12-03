const { default: mongoose } = require("mongoose");

const connectDB = async () => {
    try {
        const DB_URL = process.env.MONGO_DB
        
        const connectDB = await mongoose.connect(DB_URL);
        console.log("Database connected success fully else")
    } catch (error) {
        console.log(error)
    }
    
}

module.exports = {
    connectDB
}