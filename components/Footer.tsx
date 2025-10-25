export function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-gray-900 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-3">X402 Fair Mint</h3>
            <p className="text-sm text-gray-400">
              Fair token distribution powered by Proof of Work and Abstract Global Wallet
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-3 text-gray-300">Resources</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://docs.abs.xyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  Abstract Docs
                </a>
              </li>
              <li>
                <a
                  href="https://explorer.testnet.abs.xyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  Block Explorer
                </a>
              </li>
              <li>
                <a
                  href="https://docs.abs.xyz/abstract-global-wallet"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  AGW Documentation
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-3 text-gray-300">Network</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Chain ID: 11124</li>
              <li>Network: Abstract Testnet</li>
              <li>RPC: api.testnet.abs.xyz</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6 text-center">
          <p className="text-sm text-gray-500">
            &copy; 2024 X402 Fair Mint DApp. Built on Abstract L2.
          </p>
        </div>
      </div>
    </footer>
  );
}
