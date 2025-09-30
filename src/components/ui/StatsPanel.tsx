import React, { useEffect, useState } from "react";
import { ethers } from "ethers";
import {
  getFUSDContract,
  getDeskControllerContract,
} from "../../lib/contracts";

interface Props {
  provider: ethers.BrowserProvider | null;
}

const StatsPanel: React.FC<Props> = ({ provider }) => {
  const [supply, setSupply] = useState("0");
  const [healthy, setHealthy] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadStats = async () => {
      if (!provider) return;
      try {
        setLoading(true);
        setError(null);
        const fusd = getFUSDContract(provider);
        const desk = getDeskControllerContract(provider);

        const totalSupply = await fusd.totalSupply();
        setSupply(ethers.formatEther(totalSupply));

        const health = await desk.isHealthy();
        setHealthy(health);
      } catch (err: any) {
        console.error(err);
        setError(err.message || "Failed to load stats");
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, [provider]);

  return (
    <div>
      {loading ? (
        <p>Loading stats...</p>
      ) : (
        <>
          <p>Total fUSD Supply: {supply}</p>
          <p>Desk Health: {healthy ? "✅ Healthy" : "❌ Unhealthy"}</p>
        </>
      )}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
};

export default StatsPanel;
