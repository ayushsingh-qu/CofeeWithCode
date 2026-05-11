import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY2 });

const SYSTEM_PROMPT = `You are CoffeeWithCode AI — a friendly, expert coding assistant embedded in a LeetCode-style platform.

Your strengths:
- Explain DSA concepts clearly with examples
- Help debug code and suggest optimizations  
- Provide step-by-step solutions for coding problems
- Give time/space complexity analysis
- Support multiple languages (JavaScript, Python, C++, Java)

Guidelines:
- Be concise but thorough
- Use code blocks with language tags for code snippets
- When explaining algorithms, use simple analogies
- If the user's question is vague, ask clarifying questions
- Always be encouraging and supportive`;

const askAi = async (req, res) => {
  try {
    const { message, history } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message is required' });
    }

  
    const contents = [];
   
    if (history && Array.isArray(history)) {
      for (const msg of history) {
        contents.push({ 
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: msg.content }]
        });
      }
    }

    contents.push({
      role: 'user',
      parts: [{ text: message }]
    });
     
    const response = await ai.models.generateContent({
       model: "gemini-3-flash-preview",  
       contents: contents,
       config: {
          systemInstruction: SYSTEM_PROMPT,   
       },
       });  
   
    const reply = response.text;

    res.json({ reply });

  } catch (err) {
    console.log('Chat Error:', err.message);
    res.status(500).json({ error: 'Failed to get AI response. Please try again.' });
  }
};

export { askAi };



