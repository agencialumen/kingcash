"use client"

import { useEffect, useState } from "react"

interface ProcessingStepProps {
  coins: number
}

export function ProcessingStep({ coins }: ProcessingStepProps) {
  const [timer, setTimer] = useState(5)

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const minutes = Math.floor(timer / 60)
  const seconds = timer % 60

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl p-8 text-center">
        <div className="flex justify-center gap-1.5 mb-6">
          <div className="w-10 h-10 rounded-full bg-[#00f2ea] animate-pulse" />
          <div className="w-10 h-10 rounded-full bg-[#ff0050] animate-pulse" style={{ animationDelay: "0.2s" }} />
        </div>

        <h2 className="text-xl font-semibold text-gray-700 mb-1.5">Processing your payment</h2>
        <p className="text-gray-400 text-sm mb-6">This could take few seconds</p>

        <div className="text-5xl font-light text-gray-300 mb-8 tabular-nums">
          {minutes.toString().padStart(2, "0")}:{seconds.toString().padStart(2, "0")}
        </div>

        <div className="flex items-center justify-center gap-6 pt-6 border-t border-gray-100">
          <div className="text-center">
            <div className="flex items-center justify-center gap-0.5 mb-0.5">
              <span className="text-yellow-500 text-lg">💰</span>
              <span className="text-xl font-bold text-gray-800">{coins}</span>
            </div>
            <span className="text-xs text-gray-500">${(coins * 0.01).toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
