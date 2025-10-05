"use client"

interface SuccessStepProps {
  coins: number
  recipientUsername: string
  onReset: () => void
}

export function SuccessStep({ coins, recipientUsername, onReset }: SuccessStepProps) {
  return (
    <div className="min-h-screen bg-[#f8f8f8] flex items-center justify-center p-4">
      <div className="w-full max-w-md text-center">
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 rounded-full bg-[#d4f4dd] flex items-center justify-center">
            <svg className="w-12 h-12 text-[#4caf50]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        <h2 className="text-[22px] font-semibold text-[#2c2c2c] mb-3">Successful recharge!</h2>

        <p className="text-[14px] text-gray-600 leading-relaxed mb-1.5">
          <span className="font-semibold text-black">{coins}</span> Coins were sent to{" "}
          <span className="font-semibold text-black">{recipientUsername}</span>
        </p>

        <p className="text-[13px] text-gray-500 leading-relaxed mb-10">
          This operation has been completed. It will be processed within 24 hours!
        </p>

        <button
          onClick={onReset}
          className="w-full max-w-sm mx-auto bg-[#fe2c55] hover:bg-[#e91e4d] active:bg-[#d11a45] text-white font-semibold py-3.5 rounded-xl text-[15px] transition-colors shadow-lg"
        >
          Go back
        </button>
      </div>
    </div>
  )
}
