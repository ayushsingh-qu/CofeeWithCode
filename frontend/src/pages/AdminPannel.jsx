import React, { useEffect, useState } from "react";
import axiosClint from "../utils/AxiosClint";
import { useForm, useFieldArray } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash, Edit, Code, FileText } from "lucide-react";

// Supported Languages
const LANGS = ["cpp", "java", "python", "javascript"];

// Schema
const schema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  difficulty: z.enum(["easy", "medium", "hard"]),
  tags: z.enum(["array", "linkedList", "dp", "graph", "pointer"]),
  visibleTestCases: z.array(z.object({
    input: z.string(),
    output: z.string(),
    explaination: z.string(),
  })),
  hiddenTestCases: z.array(z.object({
    input: z.string(),
    output: z.string(),
  })),
  startCode: z.array(z.object({
    language: z.enum(LANGS),
    initialCode: z.string(),
  })),
  solution: z.array(z.object({
    language: z.enum(LANGS),
    fullCode: z.string(),
  })),
});



const AdminPannel = () => {
  const [problems, setProblems] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [activeLang, setActiveLang] = useState("cpp");

  const { register, control, handleSubmit, reset } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      visibleTestCases: [{ input: "", output: "", explaination: "" }],
      hiddenTestCases: [{ input: "", output: "" }],
      startCode: LANGS.map(l => ({ language: l, initialCode: "" })),
      solution: LANGS.map(l => ({ language: l, fullCode: "" })),
    }
  });

  const { fields: visibleFields, append: addVisible } = useFieldArray({ control, name: "visibleTestCases" });
  const { fields: hiddenFields, append: addHidden } = useFieldArray({ control, name: "hiddenTestCases" });
  const { fields: startCodeFields } = useFieldArray({ control, name: "startCode" });
  const { fields: solutionFields } = useFieldArray({ control, name: "solution" });

  const fetchProblems = async () => {
    const res = await axiosClint.get("/problem/allProblem");
    setProblems(res.data);
  };

  useEffect(() => { fetchProblems(); }, []);

  const onSubmit = async (data) => {
    if (editingId) {
      await axiosClint.patch(`/problem/update/${editingId}`, data);
    } else {
      await axiosClint.post("/problem/create", data);
    }
    reset();
    setEditingId(null);
    fetchProblems();
  };

  return (
    <div className="p-6 min-h-screen">

      <div className="grid lg:grid-rows-2 gap-6">

        {/* FORM */}
        <div className="p-5 rounded-2xl space-y-6" style={{ background: "var(--bgh)" }}>

          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Plus /> Problem Builder
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

            <input {...register("title")} placeholder="Title" className="input w-full" />

            <textarea {...register("description")} placeholder="Description (Markdown supported)" className="textarea w-full h-32" />

            <div className="flex gap-2">
              <select {...register("difficulty")} className="select w-full">
                <option value="">Difficulty</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>

              <select {...register("tags")} className="select w-full">
                <option value="">Tag</option>
                <option value="array">Array</option>
                <option value="linkedList">LinkedList</option>
                <option value="dp">DP</option>
                <option value="graph">Graph</option>
                <option value="pointer">Pointer</option>
              </select>
            </div>

            {/* LANGUAGE TABS */}
            <div>
              <div className="flex gap-2 mb-2">
                {LANGS.map(lang => (
                  <button
                    type="button"
                    key={lang}
                    onClick={() => setActiveLang(lang)}
                    className={`px-3 py-1 rounded ${activeLang === lang ? "bg-orange-400 text-black" : "bg-gray-700"}`}
                  >
                    {lang}
                  </button>
                ))}
              </div>

              {/* START CODE */}
              <div className="mb-4">
                <h3 className="flex items-center gap-2 font-semibold"><Code size={16}/> Starter Code</h3>
                {startCodeFields.map((f, i) => f.language === activeLang && (
                  <textarea
                    key={f.id}
                    {...register(`startCode.${i}.initialCode`)}
                    className="textarea w-full h-32"
                    placeholder="Write starter code"
                  />
                ))}
              </div>

              {/* SOLUTION */}
              <div>
                <h3 className="flex items-center gap-2 font-semibold"><FileText size={16}/> Solution</h3>
                {solutionFields.map((f, i) => f.language === activeLang && (
                  <textarea
                    key={f.id}
                    {...register(`solution.${i}.fullCode`)}
                    className="textarea w-full h-32"
                    placeholder="Write solution code"
                  />
                ))}
              </div>
            </div>

            {/* TEST CASES */}
            <div>
              <h3 className="font-semibold">Visible Test Cases</h3>
              {visibleFields.map((item, i) => (
                <div key={item.id} className="border p-2 rounded mt-2">
                  <input {...register(`visibleTestCases.${i}.input`)} placeholder="Input" className="input w-full" />
                  <input {...register(`visibleTestCases.${i}.output`)} placeholder="Output" className="input w-full" />
                  <input {...register(`visibleTestCases.${i}.explaination`)} placeholder="Explaination" className="input w-full" />
                </div>
              ))}
              <button type="button" onClick={() => addVisible({})} className="btn btn-sm mt-2">Add</button>
            </div>

            <div>
              <h3 className="font-semibold">Hidden Test Cases</h3>
              {hiddenFields.map((item, i) => (
                <div key={item.id} className="border p-2 rounded mt-2">
                  <input {...register(`hiddenTestCases.${i}.input`)} placeholder="Input" className="input w-full" />
                  <input {...register(`hiddenTestCases.${i}.output`)} placeholder="Output" className="input w-full" />
                </div>
              ))}
              <button type="button" onClick={() => addHidden({})} className="btn btn-sm mt-2">Add</button>
            </div>

            <button className="btn w-full" style={{ background: "var(--pc)", color: "black" }}>
              Submit Problem
            </button>

          </form>
        </div>

        {/* LIST */}
        <div className="space-y-4">
          
          <h2 className="text-2xl font-bold flex items-center gap-2">
             Update And Delete Problems
          </h2>

          {problems.map(p => (
            <div key={p._id} className="p-4 rounded-xl flex justify-between" style={{ background: "var(--bgh)" }}>
              <div>
                <h3 className="font-bold">{p.title}</h3>
                <p className="text-sm opacity-70">{p.description}</p>
                <div className="text-xs mt-1">{p.difficulty} • {p.tags}</div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => { setEditingId(p._id); reset(p); }} className="btn btn-sm"><Edit size={16}/></button>
                <button onClick={() => axiosClint.delete(`/problem/delete/${p._id}`).then(fetchProblems)} className="btn btn-sm btn-error"><Trash size={16}/></button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default AdminPannel;