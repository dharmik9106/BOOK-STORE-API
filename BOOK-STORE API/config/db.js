import dns from "dns";
import mongoose from "mongoose";

mongoose.set("debug", true);

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const resolveSrvRecords = async (host) => {
  return dns.promises.resolveSrv(`_mongodb._tcp.${host}`);
};

const buildDirectUri = async (srvUri) => {
  const parsed = new URL(srvUri);
  const host = parsed.hostname;
  const dbName = parsed.pathname === "/" ? "" : parsed.pathname;
  const authPart = parsed.username
    ? `${encodeURIComponent(parsed.username)}:${encodeURIComponent(parsed.password)}@`
    : "";

  const srvRecords = await resolveSrvRecords(host);
  const hostList = srvRecords.map((record) => `${record.name}:${record.port}`).join(",");

  const queryParams = new URLSearchParams(parsed.searchParams);
  if (!queryParams.has("tls") && !queryParams.has("ssl")) {
    queryParams.set("tls", "true");
  }

  const queryString = queryParams.toString();
  return `mongodb://${authPart}${hostList}${dbName}${queryString ? `?${queryString}` : ""}`;
};

const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    throw new Error("Missing MONGO_URI in environment configuration");
  }

  try {
    console.log("Connecting to MongoDB:", uri);
    const conn = await mongoose.connect(uri);
    console.log("MongoDB Connected:", conn.connection.host);
    return conn;
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    console.error("code:", error.code, "syscall:", error.syscall, "hostname:", error.hostname);

    if (error.code === "ECONNREFUSED" && error.syscall === "querySrv" && uri.startsWith("mongodb+srv://")) {
      try {
        const fallbackUri = await buildDirectUri(uri);
        console.warn("Retrying MongoDB connection with direct host URI:", fallbackUri);
        const conn = await mongoose.connect(fallbackUri);
        console.log("MongoDB Connected with fallback host:", conn.connection.host);
        return conn;
      } catch (fallbackError) {
        console.error("Fallback MongoDB connection error:", fallbackError.message);
        throw fallbackError;
      }
    }

    throw error;
  }
};

export default connectDB;