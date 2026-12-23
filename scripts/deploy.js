const { artifacts, network } = require("hardhat");
const { BrowserProvider, ContractFactory } = require("ethers");

module.exports = async function deploy() {
  const provider = new BrowserProvider(network.provider);
  const [admin, issuer, holder] = await provider.listAccounts();
  const { abi, bytecode } = await artifacts.readArtifact("CertificateRegistry");
  const registry = await new ContractFactory(abi, bytecode, admin).deploy();
  await registry.waitForDeployment();
  return { registry, admin, issuer, holder };
};
