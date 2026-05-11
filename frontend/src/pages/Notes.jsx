import React, { useEffect, useState } from "react";
import { BookOpen, Code, GitBranch, Layers, Database, Cpu, Network, Search, Binary, Braces } from "lucide-react";
import NotesCard from "../components/NotesCard";


const fetchTopics = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: 1,
          name: "Arrays",
          description: "Learn basics to advanced array problems",
          subtopics: ["Traversal", "Prefix Sum", "Kadane"],
          progress: 80,
          icon: Layers,
        },
        {
          id: 2,
          name: "Binary Search",
          description: "Efficient searching techniques",
          subtopics: ["Lower Bound", "Upper Bound", "Search Space"],
          progress: 60,
          icon: Search,
        },
        {
          id: 3,
          name: "Recursion",
          description: "Solve problems using recursion",
          subtopics: ["Base Case", "Backtracking"],
          progress: 40,
          icon: Code,
        },
        {
          id: 4,
          name: "Dynamic Programming",
          description: "Optimize problems using DP",
          subtopics: ["Memoization", "Tabulation"],
          progress: 30,
          icon: Cpu,
        },
        {
          id: 5,
          name: "Graphs",
          description: "Graph traversal and algorithms",
          subtopics: ["BFS", "DFS", "Shortest Path"],
          progress: 20,
          icon: Network,
        },
        {
          id: 6,
          name: "Trees",
          description: "Binary trees and BST",
          subtopics: ["Traversal", "Height", "Diameter"],
          progress: 50,
          icon: GitBranch,
        },
        {
          id: 7,
          name: "Stacks",
          description: "LIFO data structure",
          subtopics: ["Next Greater", "Balanced Parentheses"],
          progress: 70,
          icon: Braces,
        },
        {
          id: 8,
          name: "Queues",
          description: "FIFO data structure",
          subtopics: ["Deque", "Circular Queue"],
          progress: 55,
          icon: Database,
        },
        {
          id: 9,
          name: "Bit Manipulation",
          description: "Solve using bits",
          subtopics: ["XOR", "Bitmasking"],
          progress: 25,
          icon: Binary,
        },
        {
          id: 10,
          name: "Linked List",
          description: "Pointers and linked nodes",
          subtopics: ["Reverse", "Cycle Detection"],
          progress: 65,
          icon: BookOpen,
        },
      ]);
    }, 800);
  });
};


const Notes = ()=> {
  const [topics, setTopics] = useState(null);

  useEffect(() => {
    fetchTopics().then(setTopics);
  }, []);

  if (!topics) return <p className="p-6">Loading topics...</p>;

  return (
    <div className="min-h-screen p-6">
      <h1 className="text-xl font-semibold mb-6 px-4 border-l-4 border-(--primary-color)">DSA Notes</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {topics.map((topic) => (
          <NotesCard key={topic.id} topic={topic} />
        ))}
      </div>
    </div>
  );
}


export default Notes
