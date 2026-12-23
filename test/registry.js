const assert = require("node:assert/strict");
const { id, ZeroAddress, ZeroHash } = require("ethers");
const deploy = require("../scripts/deploy");

describe("Certificate registry", function () {
  let registry, issuer, holder, university;
  const hash = id("Example");
  beforeEach(async function () {
    ({ registry, issuer, holder } = await deploy());
    university = registry.connect(issuer);
  });

  function rejects(call, name) {
    return assert.rejects(call, { data: registry.interface.getError(name).selector });
  }

  it("blocks self-registration", async function () {
    await rejects(university.registerIssuer.staticCall(issuer.address), "AdminOnly");
    assert.equal(await registry.isIssuer(issuer.address), false);
  });

  it("accepts one registration per nonzero address", async function () {
    await rejects(registry.registerIssuer.staticCall(ZeroAddress), "InvalidAddress");
    await (await registry.registerIssuer(issuer.address)).wait();
    assert.equal(await registry.isIssuer(issuer.address), true);
    await rejects(registry.registerIssuer.staticCall(issuer.address), "AlreadyRegistered");
  });

  it("rejects unregistered callers including the administrator", async function () {
    for (const caller of [registry, university]) {
      await rejects(caller.issue.staticCall(holder.address, hash), "IssuerOnly");
    }
  });

  it("rejects missing recipients and fingerprints", async function () {
    await (await registry.registerIssuer(issuer.address)).wait();
    await rejects(university.issue.staticCall(ZeroAddress, hash), "InvalidAddress");
    await rejects(university.issue.staticCall(holder.address, ZeroHash), "EmptyHash");
  });

  it("preserves the original recipient after another issuance", async function () {
    await (await registry.registerIssuer(issuer.address)).wait();
    await (await university.issue(holder.address, hash)).wait();
    await (await university.issue(issuer.address, id("Another"))).wait();
    const first = await registry.credentials(1);
    assert.equal(first.recipient, holder.address);
    assert.equal(first.issuer, issuer.address);
    assert.equal(first.documentHash, hash);
    assert.equal((await registry.credentials(2)).recipient, issuer.address);
    const writes = [];
    registry.interface.forEachFunction(f => { if (!f.constant) writes.push(f.name); });
    assert.deepEqual(writes.sort(), ["issue", "registerIssuer"]);
  });
});
