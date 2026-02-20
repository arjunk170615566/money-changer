import { useState, useEffect } from "react";

function App() {

  const [amount, setAmount] = useState(1)
  const [result, setResult] = useState(0)

  const [fromCurrency, setFromCurrency] = useState("USD")
  const [toCurrency, setToCurrency] = useState("INR")

  const [currencies, setCurrencies] = useState([])


  // 🔥 All currencies load
  useEffect(() => {

    fetch(
      "https://v6.exchangerate-api.com/v6/ddfa48c43dbf2604783fda0a/latest/USD"
    )
      .then(res => res.json())
      .then(data => {

        setCurrencies(Object.keys(data.conversion_rates))

      })

  }, [])



  const convertCurrency = async () => {

    const response = await fetch(
      `https://v6.exchangerate-api.com/v6/ddfa48c43dbf2604783fda0a/latest/${fromCurrency}`
    )

    const data = await response.json()

    const rate = data.conversion_rates[toCurrency]

    setResult(amount * rate)

  }



  const swapCurrency = () => {

    setFromCurrency(toCurrency)
    setToCurrency(fromCurrency)

  }



  return (

    <div className="min-h-screen flex justify-center items-center">


      <div className="bg-white/20 backdrop-blur-xl p-8 rounded-2xl w-100 shadow-xl">


        {/* FROM */}

        <div className="bg-white rounded-xl p-4 flex justify-between items-center mb-5">

          <div>

            <p className="text-gray-500 text-sm">
              From
            </p>

            <input
              type="number"
              value={amount}
              onChange={(e)=>setAmount(e.target.value)}
              className="text-xl outline-none w-24"
            />

          </div>


          <div>

            <p className="text-gray-500 text-sm">
              Currency Type
            </p>

            <select
              value={fromCurrency}
              onChange={(e)=>setFromCurrency(e.target.value)}
              className="bg-gray-100 p-2 rounded-lg"
            >

              {
                currencies.map((cur)=>(
                  <option key={cur}>
                    {cur}
                  </option>
                ))
              }

            </select>

          </div>

        </div>



        {/* Swap */}

        <div className="flex justify-center mb-3">

          <button
          onClick={swapCurrency}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg shadow-md"
          >
            Swap
          </button>

        </div>



        {/* TO */}

        <div className="bg-white rounded-xl p-4 flex justify-between items-center mb-5">

          <div>

            <p className="text-gray-500 text-sm">
              To
            </p>

            <input
              type="number"
              value={result}
              readOnly
              className="text-xl outline-none w-24"
            />

          </div>


          <div>

            <p className="text-gray-500 text-sm">
              Currency Type
            </p>

            <select
              value={toCurrency}
              onChange={(e)=>setToCurrency(e.target.value)}
              className="bg-gray-100 p-2 rounded-lg"
            >

              {
                currencies.map((cur)=>(
                  <option key={cur}>
                    {cur}
                  </option>
                ))
              }

            </select>

          </div>

        </div>



        <button
        onClick={convertCurrency}
        className="w-full bg-blue-600 text-white py-4 rounded-xl text-lg shadow-lg"
        >

          Convert {fromCurrency} to {toCurrency}

        </button>



      </div>


    </div>

  );
}

export default App;
