module.exports = {
  HOST: "ep-long-wave-air92u1n-pooler.c-4.us-east-1.aws.neon.tech",
  USER: "neondb_owner",
  PASSWORD: "npg_PbuYvZR6s7dQ",
  DB: "neondb",
  dialect: "postgres",
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
};