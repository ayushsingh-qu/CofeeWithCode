import React, { useEffect, useState } from 'react'
import axiosClint from '../utils/AxiosClint'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'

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
  <div>
      <h1 className="text-xl text-(--text-title) my-4 border-l-4 border-(--primary-color) px-4">
        Practice Section
      </h1>

      <div className="p-4  border-l-4 border-(--bb)">

      
      {loading && <p className="text-[#C89B7B]">Loading...</p>}

      {error && <p className="text-red-400">{error}</p>}

      {/* Question List */}
      <div className="space-y-3">
        {!loading && questions.map((q) => (
          <div
            key={q._id}
            className="shadow-2xl rounded-xl px-4 py-2 flex justify-between items-center"
            style={{ background: "var(--bg-card)" }}>
            {/* Left */}
            <div>
              <h2 className="text-(--text-title) font-medium">
                {q.title}
              </h2>

              {/* Tags */}
              <div className="flex gap-2 mt-1 flex-wrap">

              <p className="text-sm text-white bg-green-600 px-2 py-0.5 rounded-md">
                {q.difficulty}
              </p>
               
                  <span
                    className="text-sm px-2 py-0.5 bg-(--primary-color)/20 text-(--text-body) rounded-md">
                    {q.tags} 
                  </span>
               
              </div>
            </div>

            {/* Right */}
         <Link to={`/practice/${q._id}`}>
              <button className=" flex gap-2 px-3 py-2 rounded-xl shadow-2xl bg-orange-500 hover:bg-orange-600 text-white text-sm">
              Solve  <ArrowRight size={20}/>
            </button>
         </Link>
            
          </div>
        ))}
      </div>

    </div>
  </div>
    
   
  )
}

export default Practice