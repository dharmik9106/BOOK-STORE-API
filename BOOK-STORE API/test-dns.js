import { promises as dnsPromises, setServers } from "dns";

setServers(["8.8.8.8", "1.1.1.1"]);

try {
  const res = await dnsPromises.resolveSrv('_mongodb._tcp.cluster0.mwgkndp.mongodb.net');
  console.log('resolveSrv success', JSON.stringify(res, null, 2));
} catch (err) {
  console.error('resolveSrv failed', err.code, err.syscall, err.hostname, err.message);
}
