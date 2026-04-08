
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Evidence {
    string public data;

    function setEvidence(string memory _data) public {
        data = _data;
    }
}
