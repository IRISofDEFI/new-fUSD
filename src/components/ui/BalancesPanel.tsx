import React, { useEffect, useState } from "react";
import { ethers } from "ethers";
import { getFUSDContract } from "../../lib/contracts";

interface Props {
  provider: ethers.BrowserProvider | null;
  account: string | null;
}

const BalancesPanel: React.FC<Props> = ({ provider, account }) => {
  const [ethBalance, setEthBalance] = useState("0");
  const [fusdBalance, setFusdBalance] = useState("0");

  useEffect(() => {
    if (!provider || !account) return;

    const loadBalances = async () => {
      try {
        // 🔹 Get ETH balance
        const ethBal = await provider.getBalance(account);
        setEthBalance(ethers.formatEther(ethBal));

        // 🔹 Get fUSD balance
        const fusd = getFUSDContract(provider);
        const fusdBal = await fusd.balanceOf(account);
        setFusdBalance(ethers.formatEther(fusdBal));
      } catch (err) {
        console.error("Error loading balances:", err);
      }
    };

    loadBalances();
  }, [provider, account]);

  return (
    <div className="p-4 border rounded-md bg-gray-50">
      <h3 className="text-lg font-semibold mb-2">Balances</h3>
      <p>ETH Balance: {ethBalance}</p>
      <p>fUSD Balance: {fusdBalance}</p>
    </div>
  );
};

export default BalancesPanel;
