"use client"

import { useState } from "react"
import { GetCoinsStep } from "@/components/get-coins-step"
import { CheckoutStep } from "@/components/checkout-step"
import { ProcessingStep } from "@/components/processing-step"
import { SuccessStep } from "@/components/success-step"

export default function Home() {
  const [step, setStep] = useState<"get-coins" | "checkout" | "processing" | "success">("get-coins")
  const [recipientUsername, setRecipientUsername] = useState("")
  const [selectedCoins, setSelectedCoins] = useState<number | null>(null)
  const [selectedPrice, setSelectedPrice] = useState<number | null>(null)

  const handleGetCoinsSubmit = (username: string, coins: number, price: number) => {
    setRecipientUsername(username)
    setSelectedCoins(coins)
    setSelectedPrice(price)
    setStep("checkout")
  }

  const handleCheckout = () => {
    setStep("processing")
    setTimeout(() => {
      setStep("success")
    }, 5000)
  }

  const handleReset = () => {
    setStep("get-coins")
    setRecipientUsername("")
    setSelectedCoins(null)
    setSelectedPrice(null)
  }

  return (
    <main className="min-h-screen bg-gray-900 flex items-start justify-center">
      <div className="w-full max-w-[430px] min-h-screen bg-white shadow-2xl">
        {step === "get-coins" && <GetCoinsStep onSubmit={handleGetCoinsSubmit} />}
        {step === "checkout" && selectedCoins && selectedPrice && (
          <CheckoutStep
            recipientUsername={recipientUsername}
            coins={selectedCoins}
            price={selectedPrice}
            onConfirm={handleCheckout}
            onBack={() => setStep("get-coins")}
          />
        )}
        {step === "processing" && selectedCoins && <ProcessingStep coins={selectedCoins} />}
        {step === "success" && selectedCoins && recipientUsername && (
          <SuccessStep coins={selectedCoins} recipientUsername={recipientUsername} onReset={handleReset} />
        )}
      </div>
    </main>
  )
}
