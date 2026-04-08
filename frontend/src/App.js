import { useState } from "react";
import { ethers } from "ethers";

const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; // ⚠️ UPDATE THIS

const abi = [
  {
    inputs: [],
    name: "data",
    outputs: [{ type: "string" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ name: "_data", type: "string" }],
    name: "setEvidence",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
];

function App() {
  const [data, setData] = useState("");
  const [input, setInput] = useState("");
  const [account, setAccount] = useState("");

  // 🔗 Connect Wallet
  async function connectWallet() {
    if (!window.ethereum) {
      alert("Install MetaMask");
      return;
    }

    const provider = new ethers.BrowserProvider(window.ethereum);
    const accounts = await provider.send("eth_requestAccounts", []);
    setAccount(accounts[0]);
  }

  // 📝 Store data
  async function setEvidence() {
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();

      const contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        abi,
        signer
      );

      const tx = await contract.setEvidence(input);
      await tx.wait();

      alert("Stored successfully!");
    } catch (err) {
      console.error(err);
      alert("Error storing data");
    }
  }

  // 📖 Get data
  async function getEvidence() {
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);

      const contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        abi,
        provider
      );

      const result = await contract.data();
      setData(result);
    } catch (err) {
      console.error(err);
      alert("Error fetching data");
    }
  }

  return (
    <div style={{ padding: 30 }}>
      <h1>Evidence DApp</h1>

      <button onClick={connectWallet}>Connect Wallet</button>

      <p><b>Account:</b> {account}</p>

      <br />

      <input
        placeholder="Enter evidence"
        onChange={(e) => setInput(e.target.value)}
      />

      <br /><br />

      <button onClick={setEvidence}>Store</button>

      <button onClick={getEvidence} style={{ marginLeft: 10 }}>
        Get Evidence
      </button>

      <h3>Stored Data:</h3>
      <p>{data}</p>
    </div>
  );
}

export default App;
