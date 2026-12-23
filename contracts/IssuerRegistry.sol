// SPDX-License-Identifier: MIT
pragma solidity 0.8.30;

contract IssuerRegistry {
    address public immutable administrator = msg.sender;
    mapping(address => bool) public isIssuer;

    event IssuerRegistered(address indexed issuer);
    error AdminOnly();
    error InvalidAddress();
    error AlreadyRegistered();
    error IssuerOnly();

    function registerIssuer(address issuer) external {
        if (msg.sender != administrator) revert AdminOnly();
        if (issuer == address(0)) revert InvalidAddress();
        if (isIssuer[issuer]) revert AlreadyRegistered();
        isIssuer[issuer] = true;
        emit IssuerRegistered(issuer);
    }

    modifier onlyIssuer() {
        if (!isIssuer[msg.sender]) revert IssuerOnly();
        _;
    }
}
