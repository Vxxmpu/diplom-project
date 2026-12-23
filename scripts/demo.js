const deploy = require("./deploy");
const { id } = require("ethers");

async function main() {
  const { registry, issuer, holder } = await deploy();
  const university = registry.connect(issuer);
  const hash = id("Sample diploma");
  console.log("Administrator:", await registry.administrator());
  try {
    await university.issue.staticCall(holder.address, hash);
    throw Error("Unexpected authorization");
  } catch (error) {
    if (error.data !== registry.interface.getError("IssuerOnly").selector) throw error;
    console.log("Unregistered issuer rejected");
  }
  await (await registry.registerIssuer(issuer.address)).wait();
  console.log("Registered university:", issuer.address);
  await (await university.issue(holder.address, hash)).wait();
  const record = await registry.credentials(1);
  console.log("Credential #1 issued by", record.issuer);
  console.log("Fixed recipient:", record.recipient);
  console.log("Document hash:", record.documentHash);
}

main().catch(error => { console.error(error); process.exitCode = 1; });
