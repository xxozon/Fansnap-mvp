import { useState } from 'react'
import { ethers } from 'ethers'

export default function WalletConnect() {
  const [addr, setAddr] = useState(null)

  async function connect() {
    if (!window.ethereum) return alert('Install MetaMask')
    const provider = new ethers.BrowserProvider(window.ethereum)
    await provider.send('eth_requestAccounts', [])
    const signer = await provider.getSigner()
    const address = await signer.getAddress()
    setAddr(address)
  }

  return (
    <div>
      {addr ? <div>Connected: {addr}</div> : <button onClick={connect}>Connect Wallet</button>}
    </div>
  )
}
