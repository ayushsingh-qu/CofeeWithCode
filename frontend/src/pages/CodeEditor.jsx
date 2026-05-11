import React, { useEffect, useState } from "react";
import Editor from "@monaco-editor/react";
import { useParams } from "react-router";
import axiosClient from "../utils/AxiosClint";
import Head from "../components/Head";


const LANGUAGES = [
  { label: "JavaScript", value: "javascript" },
  { label: "C++", value: "cpp" },
  { label: "Java", value: "java" },
  { label: "Python", value: "python" },
];

const ProblemTab = ({problem})=>{
       
        if(!problem) return  <p>Loading...</p>
         
        return (
          <>
        
            <h1 className="text-2xl font-semibold">
              {problem.title}
            </h1>

   
            <span className="text-sm text-orange-400 capitalize">
              {problem.difficulty}
            </span>


            <div className="mt-2 text-xs text-gray-400">
              {problem.tags}
            </div>


            <div className="mt-4 whitespace-pre-line text-sm text-[#b8a99a]">
              {problem.description}
            </div>


            <div className="mt-6">
              <h2 className="text-lg font-semibold mb-2">Examples</h2>

              {problem.visibleTestCases?.map((tc, i) => (
                <div
                  key={i}
                  className="mb-4 p-3 rounded bg-[#1c140f] border border-[#2a1d17]"
                >
                  <p><b>Input:</b> {tc.input}</p>
                  <p><b>Output:</b> {tc.output}</p>
                  <p className="text-sm text-gray-400">
                    {tc.explaination}
                  </p>
                </div>
              ))}
            </div>
          </>
        )
       
}

const SolutionTab = ()=>{
  return (
    <h1> Solution is Not Available</h1>
  )
}

const SubmissionTab = ()=>{
  return (
    <h1>Your Sunbmission is Not Stored Please Buy A Subscription plan for this</h1>
  )
}

const AskAiTAb = ()=>{
  return (
    <div className="flex flex-col w-full h-[95%] items-center bg-(--bg-card3) m-0">
     <div className="flex bg-(--bg-head) border-b-2 border-(--primary-color) h-8 w-full ">
        <h1 className="py-1 px-2">Coffee With Code </h1>
     </div>
     <div className="h-full w-full no-scrollbar overflow-scroll">
          <div className="chat chat-start">
            <div className="chat-bubble bg-(--primary-color)/25">
               It's over Anakin,
              <br />
               I have the high ground.
            </div>
          </div>
         <div className="chat chat-end">
           <div className="chat-bubble bg-(--primary-color)">You underestimate my power!</div>
        </div>
     </div>

     <div className="flex w-full h-10 bg-(--bg-head) border border-(--base-border) gap-2 justify-evenly">
       <input 
        className="h-full w-[80%] outline-none"
        placeholder="write your msg"
        type="text" />
        <button className="bg-(--primary-color) py-1 text-center px-3 rounded-2xl my-1">Send</button>
     </div>
  </div>
  )
}


const CodeEditor = () => {
  const { id } = useParams();

  const [problem, setProblem] = useState(null);
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState("");
  const [tab, setTab] = useState("problems");

  // 🔥 Fetch Problem
  useEffect(() => {
    const fetchProblem = async () => {
      try {
        const res = await axiosClient.get(`/problem/${id}`);
        const data = res.data;

        setProblem(data);
        loadStarterCode(data, "javascript");
      } catch (err) {
        console.error(err);
      }
    };

    fetchProblem();
  }, [id]);


  const loadStarterCode = (data, lang) => {
    const saved = localStorage.getItem(`${id}-${lang}`);
    if (saved) {
      setCode(saved);
      return;
    }

    const match = data.startCode?.find(
      (item) => item.language.toLowerCase() === lang
    );

    setCode(match?.initialCode || "// Start coding...");
  };


  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    if (problem) loadStarterCode(problem, lang);
  };


  const handleCodeChange = (value) => {
    setCode(value);
    localStorage.setItem(`${id}-${language}`, value);
  };

  return (
   <div>
    <div><Head></Head></div>
     <div className="h-screen flex bg-(--bg-main) text-[#f5f5f5] rounded-2xl">
      <div className="md:w-[40%] w-full overflow-y-auto p-5 border-r border-(--base-border)">

        <div className=" bg-(--bg-head) border border-(--base-border) w-full h-8 flex justify-evenly">
          <button 
            onClick={()=>setTab('problems')}
            className={`px-4 py-1 rounded transition 
           ${tab === 'problems'? 'text-(--primary-color)': 'text-(--text-muted) hover:text-(--text-glow)'
            }`}
            >Problems</button>

         <button
          onClick={() => setTab('solutions')}
          className={`px-4 py-1 rounded transition 
           ${tab === 'solutions'? 'text-(--primary-color)': 'text-(--text-muted) hover:text-(--text-glow)'
          }`}
           >Solutions</button>

          <button 
            onClick={()=>setTab('submissions')}
            className={`px-4 py-1 rounded transition 
           ${tab === 'submissions'? 'text-(--primary-color)': 'text-(--text-muted) hover:text-(--text-glow)'
           }`}
            >Submissions</button>

          <button 
            onClick={()=>setTab('askAi')}
            className={`px-4 py-1 rounded transition 
             ${tab === 'askAi'? 'text-(--primary-color)': 'text-(--text-muted) hover:text-(--text-glow)'
             }`}
            >AskAi</button>

        </div>
       {tab === "problems" && <ProblemTab problem={problem} />}
       {tab ==="solutions" && <SolutionTab/>}
       {tab ==="submissions"&& <SubmissionTab/>}
       {tab ==="askAi"&& <AskAiTAb/>}
  
      </div>


      <div className="w-[60%] flex-col md:block hidden">

        <div className="flex justify-between items-center p-3 border-b border-(--base-border) bg-(--bg-card2)">

          <select
            value={language}
            onChange={(e) => handleLanguageChange(e.target.value)}
            className="bg-[#0e0a07] border border-[#2a1d17] px-3 py-1 rounded"
          >
            {LANGUAGES.map((lang) => (
              <option key={lang.value} value={lang.value}>
                {lang.label}
              </option>
            ))}
          </select>
      
          <div className="flex gap-2">
            <button className="px-4 py-1 bg-(--bg-btn2) text-black rounded">
              Run
            </button>
            <button className="px-4 py-1 bg-(--primary-color) text-black rounded">
              Submit
            </button>
          </div>
        </div>

       
        <Editor
          height="90%"
          language={language === "cpp" ? "cpp" : language}
          theme="hc-black"
          value={code}
          onChange={handleCodeChange}
          options={{
            fontSize: 16,
            minimap: { enabled: false },
            fontFamily: "Fira Code, monospace",
            smoothScrolling: true,
          }}
        />
      </div>

    </div>
   </div>
  );
};

export default CodeEditor;