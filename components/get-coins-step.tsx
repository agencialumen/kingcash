"use client"

import { HelpCircle, MoreHorizontal, Share2 } from "lucide-react"
import { useState } from "react"

interface GetCoinsStepProps {
  onSubmit: (username: string, coins: number, price: number) => void
}

const coinPackages = [
  { coins: 30, price: 0.31 },
  { coins: 350, price: 3.65 },
  { coins: 700, price: 7.25 },
  { coins: 1400, price: 14.49 },
  { coins: 3500, price: 36.2 },
]

function CoinIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" fill="url(#coinGradient)" />
      <circle cx="12" cy="12" r="8" fill="#FDB022" />
      <path
        d="M12 6C8.686 6 6 8.686 6 12s2.686 6 6 6 6-2.686 6-6-2.686-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z"
        fill="#F59E0B"
        opacity="0.5"
      />
      <defs>
        <linearGradient id="coinGradient" x1="12" y1="2" x2="12" y2="22">
          <stop offset="0%" stopColor="#FCD34D" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function TikTokIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  )
}

export function GetCoinsStep({ onSubmit }: GetCoinsStepProps) {
  const [username, setUsername] = useState("")
  const [selectedPackage, setSelectedPackage] = useState<number | null>(null)
  const [showCustomInput, setShowCustomInput] = useState(false)
  const [customAmount, setCustomAmount] = useState("")

  const handlePackageSelect = (coins: number) => {
    setSelectedPackage(coins)
    setShowCustomInput(false)
    setCustomAmount("")
  }

  const handleCustomClick = () => {
    setShowCustomInput(true)
    setSelectedPackage(null)
  }

  const handleCustomAmountChange = (value: string) => {
    const numValue = value.replace(/\D/g, "")
    setCustomAmount(numValue)
    if (numValue) {
      setSelectedPackage(Number.parseInt(numValue))
    }
  }

  const calculateCustomPrice = (coins: number) => {
    const pricePerCoin = 36.2 / 3500
    return coins * pricePerCoin
  }

  const handleBuyClick = () => {
    if (!username.trim()) {
      alert("Please enter a username")
      return
    }
    if (selectedPackage) {
      const pkg = coinPackages.find((p) => p.coins === selectedPackage)
      if (pkg) {
        onSubmit(username, pkg.coins, pkg.price)
      } else if (customAmount) {
        const coins = Number.parseInt(customAmount)
        const price = calculateCustomPrice(coins)
        onSubmit(username, coins, price)
      }
    }
  }

  const selectedPrice = selectedPackage
    ? coinPackages.find((p) => p.coins === selectedPackage)?.price ||
      calculateCustomPrice(Number.parseInt(customAmount || "0"))
    : 0

  return (
    <div className="min-h-screen bg-[#f8f8f8] pb-24">
      <div className="sticky top-0 bg-white border-b border-gray-200 px-3 py-2.5 flex items-center justify-between z-10">
        <div className="w-6" />
        <h1 className="text-[16px] font-semibold text-black">Get Coins</h1>
        <div className="flex items-center gap-2">
          <button className="p-0.5">
            <MoreHorizontal className="w-5 h-5 text-black" strokeWidth={2} />
          </button>
          <button className="p-0.5">
            <HelpCircle className="w-5 h-5 text-black" strokeWidth={2} />
          </button>
          <button className="p-0.5">
            <Share2 className="w-5 h-5 text-black" strokeWidth={2} />
          </button>
        </div>
      </div>

      <div className="px-3 pt-3 pb-2">
        <div className="bg-white rounded-xl p-3 flex items-center gap-2.5 shadow-sm border border-gray-100">
          <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center flex-shrink-0">
            <TikTokIcon className="w-6 h-6 text-white" />
          </div>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter username"
            className="flex-1 text-[14px] text-black placeholder:text-gray-400 bg-transparent focus:outline-none"
          />
        </div>
      </div>

      <div className="px-3 pt-3 pb-2">
        <h2 className="text-[15px] font-semibold text-black mb-1.5">Recharge</h2>
        <div className="flex items-start gap-1">
          <p className="text-[12px] text-[#fe2c55] leading-snug flex-1">
            Save around 25% with a lower third-party service fee.
          </p>
          <button className="flex-shrink-0 mt-0.5">
            <HelpCircle className="w-3.5 h-3.5 text-gray-400" strokeWidth={2} />
          </button>
        </div>
      </div>

      <div className="px-3 pb-3">
        <div className="grid grid-cols-3 gap-2 mb-2">
          {coinPackages.slice(0, 3).map((pkg) => (
            <button
              key={pkg.coins}
              onClick={() => handlePackageSelect(pkg.coins)}
              className={`rounded-xl p-3 text-center transition-all ${
                selectedPackage === pkg.coins
                  ? "bg-[#fff0f3] border-2 border-[#fe2c55]"
                  : "bg-white hover:bg-gray-50 active:bg-gray-100 border-2 border-transparent"
              }`}
            >
              <div className="flex items-center justify-center gap-0.5 mb-1.5">
                <CoinIcon className="w-4 h-4" />
                <span className="text-[18px] font-bold text-black">{pkg.coins}</span>
              </div>
              <p className="text-[12px] text-gray-600 font-medium">${pkg.price.toFixed(2)}</p>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2">
          {coinPackages.slice(3, 5).map((pkg) => (
            <button
              key={pkg.coins}
              onClick={() => handlePackageSelect(pkg.coins)}
              className={`rounded-xl p-3 text-center transition-all ${
                selectedPackage === pkg.coins
                  ? "bg-[#fff0f3] border-2 border-[#fe2c55]"
                  : "bg-white hover:bg-gray-50 active:bg-gray-100 border-2 border-transparent"
              }`}
            >
              <div className="flex items-center justify-center gap-0.5 mb-1.5">
                <CoinIcon className="w-4 h-4" />
                <span className="text-[18px] font-bold text-black">{pkg.coins.toLocaleString()}</span>
              </div>
              <p className="text-[12px] text-gray-600 font-medium">${pkg.price.toFixed(2)}</p>
            </button>
          ))}
          <button
            onClick={handleCustomClick}
            className={`rounded-xl p-3 flex items-center justify-center transition-all ${
              showCustomInput
                ? "bg-[#fff0f3] border-2 border-[#fe2c55]"
                : "bg-white hover:bg-gray-50 active:bg-gray-100 border-2 border-transparent"
            }`}
          >
            <span className="text-[15px] font-semibold text-black">Custom</span>
          </button>
        </div>

        {showCustomInput && (
          <div className="mt-2.5 bg-white rounded-xl p-3 border-2 border-[#fe2c55]">
            <label className="block text-[12px] font-medium text-gray-700 mb-1.5">Enter coin amount</label>
            <div className="flex items-center gap-2">
              <div className="flex-1 relative">
                <CoinIcon className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  inputMode="numeric"
                  value={customAmount}
                  onChange={(e) => handleCustomAmountChange(e.target.value)}
                  placeholder="e.g. 5000"
                  className="w-full pl-9 pr-3 py-2.5 bg-[#f8f8f8] border border-gray-200 rounded-lg text-[14px] font-semibold text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#fe2c55] focus:border-transparent"
                />
              </div>
            </div>
            {customAmount && (
              <p className="mt-1.5 text-[11px] text-gray-600">
                Estimated price: ${calculateCustomPrice(Number.parseInt(customAmount)).toFixed(2)}
              </p>
            )}
          </div>
        )}
      </div>

      <div className="mx-3 mb-2.5">
        <div className="bg-white rounded-xl p-3 flex items-center gap-2.5 shadow-sm border border-gray-100">
          <div className="flex items-center gap-0.5 text-2xl">
            <TikTokIcon className="w-7 h-7 text-black" />
            <span>👏💰</span>
          </div>
          <div className="flex-1">
            <p className="text-[13px] font-semibold text-black mb-0.5">Invite & Get Rewards</p>
            <p className="text-[11px] text-gray-500">Check out this new feature!</p>
          </div>
          <svg className="w-4 h-4 text-gray-400 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>

      <div className="mx-3 mb-3">
        <div className="bg-white rounded-xl p-3 flex items-center gap-2.5 shadow-sm border border-gray-100">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center flex-shrink-0">
            <div className="w-7 h-7 bg-black rounded-lg flex items-center justify-center">
              <CoinIcon className="w-4 h-4" />
            </div>
          </div>
          <p className="flex-1 text-[11px] text-gray-700 leading-snug">
            Add this page to the mobile desktop for easy access with just one click
          </p>
        </div>
      </div>

      <div className="flex justify-center mb-3">
        <TikTokIcon className="w-14 h-14 text-gray-200" />
      </div>

      <div className="mx-3 mb-3">
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-[12px] text-gray-600">Special offer</span>
          <div className="flex items-center gap-0.5">
            <span className="text-[12px] text-[#fe2c55] font-medium">Unlock 5% cash back</span>
            <svg className="w-3.5 h-3.5 text-[#fe2c55]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>

        <div className="flex items-center justify-center gap-1.5 flex-wrap mb-3">
          <div className="w-11 h-7 bg-[#1434CB] rounded flex items-center justify-center text-white text-[8px] font-bold shadow-sm">
            VISA
          </div>
          <div className="w-11 h-7 bg-white rounded flex items-center justify-center shadow-sm border border-gray-200">
            <div className="flex items-center gap-0.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#EB001B]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#F79E1B] -ml-1" />
            </div>
          </div>
          <div className="w-11 h-7 bg-white rounded flex items-center justify-center shadow-sm border border-gray-200">
            <div className="w-2.5 h-2.5 rounded-full bg-[#0079C1]" />
          </div>
          <div className="w-11 h-7 bg-[#016FD0] rounded flex items-center justify-center text-white text-[7px] font-bold shadow-sm">
            AMEX
          </div>
          <div className="w-11 h-7 bg-white rounded flex items-center justify-center shadow-sm border border-gray-200">
            <span className="text-[8px] font-bold text-[#0E4C96]">JCB</span>
          </div>
          <div className="w-11 h-7 bg-[#003087] rounded flex items-center justify-center shadow-sm">
            <span className="text-[7px] font-bold text-white">PayPal</span>
          </div>
        </div>
      </div>

      {selectedPackage && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-3 py-3">
          <button
            onClick={handleBuyClick}
            className="w-full bg-[#fe2c55] hover:bg-[#e91e4d] active:bg-[#d11a45] text-white font-semibold text-[15px] py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-lg"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L3 7v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5z" />
            </svg>
            Buy for ${selectedPrice.toFixed(2)}
          </button>
        </div>
      )}
    </div>
  )
}
