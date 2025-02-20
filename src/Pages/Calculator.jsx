"use client"

import { useState, useEffect } from "react"
import AOS from "aos"
import "aos/dist/aos.css"
import { CalculatorIcon as CalcIcon } from "lucide-react"

const Calculator = () => {
  const [loanAmount, setLoanAmount] = useState(50000)
  const [term, setTerm] = useState(12)

  useEffect(() => {
    AOS.init({ duration: 1000, once: true })
  }, [])

  const interestRate = 0.05 / 12
  const monthlyPayment =
    (loanAmount * interestRate * Math.pow(1 + interestRate, term)) / (Math.pow(1 + interestRate, term) - 1)

  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Calculate Your Loan
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Use our loan calculator to estimate your monthly payments
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Input Fields */}
          <div className="space-y-6" data-aos="fade-up" data-aos-delay="200">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Loan Amount: ${loanAmount.toLocaleString()}
              </label>
              <input
                type="range"
                min="1000"
                max="100000"
                value={loanAmount}
                onChange={(e) => setLoanAmount(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Loan Term: {term} months</label>
              <input
                type="range"
                min="6"
                max="60"
                value={term}
                onChange={(e) => setTerm(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Monthly Payment Box */}
            <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-6" data-aos="fade-up" data-aos-delay="400">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-gradient-to-r from-pink-500 to-purple-600 w-12 h-12 rounded-full flex items-center justify-center">
                  <CalcIcon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold">Monthly Payment</h3>
              </div>
              <p className="text-3xl font-bold text-pink-600">${Math.round(monthlyPayment).toLocaleString()}/mo</p>
            </div>
          </div>

          {/* Right Side - Loan Summary */}
          <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-2xl p-8" data-aos="fade-up" data-aos-delay="600">
            <h3 className="text-xl font-semibold mb-4">Loan Summary</h3>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Principal Amount</span>
                <span className="font-semibold">${loanAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Loan Term</span>
                <span className="font-semibold">{term} months</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Interest Rate</span>
                <span className="font-semibold">5.00%</span>
              </div>
              <div className="border-t pt-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Payment</span>
                  <span className="font-semibold">${Math.round(monthlyPayment * term).toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Calculator;
