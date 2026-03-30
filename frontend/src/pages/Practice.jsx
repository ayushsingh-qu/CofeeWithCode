import React, { useEffect, useState } from 'react'
import axiosClint from '../utils/AxiosClint'

const Practice = () => {

  const [questions, setQuestions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const response = await axiosClint.get('/problem/allProblem')
        console.log(response.data)

        // agar response.data direct array hai
        setQuestions(response.data)

      } catch (err) {
        console.error(err)
        setError("Failed to fetch questions")
      } finally {
        setLoading(false)
      }
    }

    fetchQuestions()
  }, [])

  return (
    <div className="p-4">

      <h1 className="text-xl text-[#E6D3C5] mb-4">
        Practice Section
      </h1>

      {/* Loading */}
      {loading && <p className="text-[#C89B7B]">Loading...</p>}

      {/* Error */}
      {error && <p className="text-red-400">{error}</p>}

      {/* Question List */}
      <div className="space-y-3">
        {!loading && questions.map((q) => (
          <div
            key={q._id}
            className="
              bg-[#2A1F18]/60 backdrop-blur-md
              border border-[#3A2A21]
              rounded-xl p-4
              flex justify-between items-center
            "
          >
            {/* Left */}
            <div>
              <h2 className="text-[#F5E6D3] font-medium">
                {q.title}
              </h2>

              <p className="text-xs text-[#C89B7B]">
                {q.difficulty}
              </p>

              {/* Tags */}
              <div className="flex gap-2 mt-1 flex-wrap">
               
                  <span
                    className="
                      text-xs px-2 py-0.5
                      bg-orange-500/20 text-orange-300
                      rounded-md
                    "
                  >
                    {q.tags}
                  </span>
               
              </div>
            </div>

            {/* Right */}
            <button className="
              px-3 py-1 rounded-lg
              bg-orange-500 hover:bg-orange-600
              text-white text-sm
            ">
              Solve
            </button>
          </div>
        ))}
      </div>

    </div>
  )
}

export default Practice