import { Alchemy, Network } from "alchemy-sdk";
import { useEffect, useState } from "react";

import "./App.css";
import { JsonRpcProvider } from "ethers";

// Refer to the README doc for more information about using API
// keys in client-side code. You should never do this in production
// level code.
const settings = {
   apiKey: process.env.REACT_APP_ALCHEMY_API_KEY,
   network: Network.ETH_MAINNET,
};

// In this week's lessons we used ethers.js. Here we are using the
// Alchemy SDK is an umbrella library with several different packages.
//
// You can read more about the packages here:
//   https://docs.alchemy.com/reference/alchemy-sdk-api-surface-overview#api-surface
const alchemy = new Alchemy(settings);

function App() {
   const [blockNumber, setBlockNumber] = useState("latest");

   useEffect(() => {
      async function getBlockNumber() {
         setBlockNumber(await alchemy.core.getBlockNumber());

         // Connect to the Ethereum network
         const provider = new JsonRpcProvider(
            process.env.REACT_APP_ALCHEMY_NETWORK_URL,
         );

         // Get block by number
         const blockNumber = "latest";
         const block = await provider.getBlock(blockNumber);

         console.log(block);
      }

      getBlockNumber();
   });

   return <div className="App">Block Number: {blockNumber}</div>;
}

export default App;
