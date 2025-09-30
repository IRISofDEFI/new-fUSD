import { ethers } from "ethers";
import fusdAbi from "../abis/fusd.json";
import deskControllerAbi from "../abis/deskController.json";

export const FUSD_ADDRESS = "0x7A9ab9D0E2ca7472d1339F082F79F2F712F8Ebc9";
export const DESK_CONTROLLER_ADDRESS =
  "0xE2B00878fA4A06E5cAB555df3BBAD39c5eDFD2c8";

export { fusdAbi, deskControllerAbi };

export const getFUSDContract = (
  signerOrProvider: ethers.Signer | ethers.Provider
) => {
  return new ethers.Contract(FUSD_ADDRESS, fusdAbi, signerOrProvider);
};

export const getDeskControllerContract = (
  signerOrProvider: ethers.Signer | ethers.Provider
) => {
  return new ethers.Contract(
    DESK_CONTROLLER_ADDRESS,
    deskControllerAbi,
    signerOrProvider
  );
};
