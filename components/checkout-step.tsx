"use client"

import { ArrowLeft, HelpCircle } from "lucide-react"
import Image from "next/image"

interface CheckoutStepProps {
  recipientUsername: string
  coins: number
  price: number
  onConfirm: () => void
  onBack: () => void
}

export function CheckoutStep({ recipientUsername, coins, price, onConfirm, onBack }: CheckoutStepProps) {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-4">
        <button onClick={onBack} className="p-2 -ml-2">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-semibold flex-1">Resumo do pedido</h1>
        <button className="p-2">
          <HelpCircle className="w-5 h-5" />
        </button>
      </div>

      <div className="px-4 py-3">
        <div className="bg-[#e8f9f5] rounded-lg px-4 py-2 flex items-center justify-center gap-2">
          <svg className="w-4 h-4 text-[#25d0a2]" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L3 7v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5z" />
          </svg>
          <span className="text-sm text-gray-700">Pagamento seguro</span>
          <svg className="w-3 h-3 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>

      <div className="flex-1 px-4 py-4">
        <div className="mb-6">
          <h3 className="text-sm text-gray-600 mb-3">Conta</h3>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full overflow-hidden">
                <Image src="/images/king-cash-logo.jpg" alt="KING CA$H" fill className="object-cover" />
              </div>
              <span className="font-semibold">@the.king.cash5</span>
            </div>
          </div>
        </div>

        <div className="mb-6 pb-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <span className="text-base">Compra de {coins} Moedas</span>
            <span className="text-lg font-bold">R${price.toFixed(2)}</span>
          </div>
          <p className="text-xs text-gray-500 mt-1">Para: @{recipientUsername}</p>
        </div>

        <div className="mb-6">
          <h3 className="text-sm text-gray-600 mb-3">Forma de pagamento</h3>

          <button className="w-full flex items-center justify-between p-4 bg-white border border-gray-300 rounded-lg mb-3">
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-[#25d0a2]" viewBox="0 0 24 24" fill="currentColor">
                <rect x="2" y="6" width="20" height="12" rx="2" />
              </svg>
              <span className="text-sm font-medium">PIX</span>
            </div>
            <svg className="w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <button className="w-full flex items-center justify-between p-4 bg-white border border-gray-300 rounded-lg mb-3">
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-gray-600" viewBox="0 0 24 24" fill="currentColor">
                <rect x="2" y="6" width="20" height="12" rx="2" />
                <path d="M2 10h20" stroke="white" strokeWidth="1" />
              </svg>
              <span className="text-sm font-medium">Adicionar Cartão De Crédito Ou Débito</span>
            </div>
            <svg className="w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <button className="w-full flex items-center justify-between p-4 bg-white border border-gray-300 rounded-lg mb-3">
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-blue-600" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7 10h10v4H7z" />
              </svg>
              <span className="text-sm font-medium">PayPal</span>
            </div>
            <div className="w-4 h-4 rounded-full border-2 border-gray-300" />
          </button>

          <button className="w-full flex items-center justify-between p-4 bg-white border border-gray-300 rounded-lg">
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-gray-600" viewBox="0 0 24 24" fill="currentColor">
                <rect x="4" y="4" width="16" height="16" rx="2" />
              </svg>
              <span className="text-sm font-medium">Boleto</span>
            </div>
            <svg className="w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <p className="text-xs text-gray-500 leading-relaxed">
          Ao tocar em <span className="font-semibold">Pagar</span>, você concorda com nossa{" "}
          <span className="underline">Política de Itens Virtuais</span> e reconhece que leu a{" "}
          <span className="underline">Política de...</span>
        </p>
      </div>

      <div className="sticky bottom-0 bg-white border-t border-gray-200 px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <span className="text-lg font-bold">Total</span>
          <span className="text-lg font-bold">R${price.toFixed(2)}</span>
        </div>
        <button
          onClick={onConfirm}
          className="w-full bg-[#fe2c55] hover:bg-[#fe2c55]/90 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L3 7v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5z" />
          </svg>
          Pagar agora
        </button>
      </div>
    </div>
  )
}
