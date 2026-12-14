import mongoose from "mongoose"
import os from 'os'

const formateMemory = (bytes) =>
    (bytes / 1024 / 1024).toFixed(2) + "MB"


export const healthController = async (req, res) => {

    const startTime = Date.now()

    const memory = process.memoryUsage();


    const health = {
        status: "OK",
        app: {
            appName: process.env.npm_package_name,
            pid: process.pid,
            nodeVersion: process.version,
            environment: process.env.NODE_ENV || "development",
        },
        system: {
            platform: os.platform(),
            cpuCores: os.cpus().length,
            arch: process.arch,
            hostname: os.hostname(),
            freeMemory: formateMemory(os.freemem()),
            totalMemory: formateMemory(os.totalmem())
        },

        memory: {
            rss: formateMemory(memory.rss),
            heapUsed: formateMemory(memory.heapUsed),
            heapTotal: formateMemory(memory.heapTotal),
            external: formateMemory(memory.external)
        },
        database: "OK"
    }

    try {
        await mongoose.connection.db.admin().ping()
    } catch (error) {
        health.status = "ERROR";
        health.database = "DOWN";
    }

    health.responseTime = Date.now() - startTime.toFixed(0) + "ms"

    res.json({ health })

}