import mongoose from "mongoose";
import logger from "./logger.js";
const options = {
    autoIndex: false,
    maxPoolSize: 10,
    socketTimeoutMS: 30000,
    serverSelectionTimeoutMS: 5000,
    family: 4
}

const connectDb = async () => {
    const dbURI = process.env.MONGOURI;

    if (!dbURI) {
        logger.error(`MONGOURI is not defined in env file`);
        process.exit(1)
    }
    try {
        mongoose.connection.on('connect', () => {
            console.info("MongoDB Connected Successfully ✅");
            if (process.env.NODE_ENV !== "production") {
                logger.info("Environment: ", process.env.NODE_ENV);
            }
        })
        mongoose.connection.on('error', (err) => {
            logger.error("Mongodb connection error: ", err);
        })
        mongoose.connection.on('disconnected', () => {
            logger.error("Mongodb Disconnected. Retrying....")
        })
        await mongoose.connect(dbURI, options)
    } catch (error) {
        logger.error("MongoDB Connection Failed. Retrying in 5 seconds...");
        setTimeout(connectDb, 5000)

    }
}


process.on('SIGINT', async () => {
    await mongoose.connection.close();
    logger.info("Mongodb connection close due to app terminated");
    process.exit(0)
})

export default connectDb