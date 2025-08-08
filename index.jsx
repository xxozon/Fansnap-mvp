import WalletConnect from '../components/WalletConnect'

export default function Home() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">FanSnap — Crypto-only MVP</h1>
      <WalletConnect />
    </div>
  )
}
