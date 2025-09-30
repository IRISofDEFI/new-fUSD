import React, { useState } from "react";
import { ethers } from "ethers";
import { getDeskControllerContract } from "../../lib/contracts";

interface Props {
  provider: ethers.BrowserProvider | null;
  account: string | null;
}

const MintBurnCard: React.FC<Props> = ({ provider, account }) => {
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleMint = async () => {
    if (!provider || !account) return;
    try {
      setLoading(true);
      setError(null);
      const signer = await provider.getSigner();
      const desk = getDeskControllerContract(signer);
      const tx = await desk.mint(ethers.parseEther(amount));
      await tx.wait();
      alert("✅ Minted fUSD!");
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Minting failed");
    } finally {
      setLoading(false);
    }
  };

  const handleBurn = async () => {
    if (!provider || !account) return;
    try {
      setLoading(true);
      setError(null);
      const signer = await provider.getSigner();
      const desk = getDeskControllerContract(signer);
      const tx = await desk.burn(ethers.parseEther(amount));
      await tx.wait();
      alert("🔥 Burned fUSD!");
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Burning failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <button onClick={handleMint} disabled={loading}>
        {loading ? "Minting..." : "Mint fUSD"}
      </button>
      <button onClick={handleBurn} disabled={loading}>
        {loading ? "Burning..." : "Burn fUSD"}
      </button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
};

export default MintBurnCard;
