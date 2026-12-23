// SPDX-License-Identifier: MIT
pragma solidity 0.8.30;

import "./IssuerRegistry.sol";

contract CertificateRegistry is IssuerRegistry {
    struct Credential {
        address issuer;
        address recipient;
        uint64 issuedAt;
        bytes32 documentHash;
    }

    uint256 public count;
    mapping(uint256 => Credential) public credentials;

    event Issued(uint256 indexed id, address indexed issuer, address indexed recipient);
    error EmptyHash();

    // Only a document fingerprint is public. The holder keeps the original file.
    function issue(address recipient, bytes32 documentHash) external onlyIssuer returns (uint256 id) {
        if (recipient == address(0)) revert InvalidAddress();
        if (documentHash == bytes32(0)) revert EmptyHash();
        id = ++count;
        credentials[id] = Credential(msg.sender, recipient, uint64(block.timestamp), documentHash);
        emit Issued(id, msg.sender, recipient);
    }
}
