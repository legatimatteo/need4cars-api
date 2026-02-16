const crypto = require("crypto");

export default async (data: any) =>
  await crypto.createHash("sha256").update(data).digest("hex");
