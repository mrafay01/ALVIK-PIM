import bcrypt from "bcryptjs";
import fs from "node:fs";
import crypto from "node:crypto";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
const sp = process.argv[3];
async function main() {
  await connectDB();
  if (process.argv[2] === "delete") {
    const r = await User.deleteMany({ email: /@alvik-test\.invalid$/ });
    console.log("deleted", r.deletedCount, "remaining", await User.countDocuments());
    process.exit(0);
  }
  const password = crypto.randomBytes(9).toString("base64url") + "9a";
  await User.create({ name: "Demo Admin", email: "shots@alvik-test.invalid", passwordHash: await bcrypt.hash(password, 10), role: "administrator", active: true });
  fs.writeFileSync(`${sp}/shots-creds.json`, JSON.stringify({ email: "shots@alvik-test.invalid", password }));
  console.log("created");
  process.exit(0);
}
main();
