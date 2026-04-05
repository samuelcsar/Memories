const mongoose=require("mongoose")

require("dotenv").config()

mongoose.set("strictQuery", true)

const dns = require("dns"); dns.setServers(["1.1.1.1", "8.8.8.8"])

async function main() {
    await mongoose.connect(`mongodb+srv://${process.env.DBUSER}:${process.env.DBPASS}@cluster0.txbvx4j.mongodb.net/?appName=Cluster0`)
    console.log("conectado com sucesso!")
}

main().catch((err)=>console.log(err))

module.exports=main