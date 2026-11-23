// Service for direct client-side Gemini API calls using the user's personal API key and model selection

const KEY_STORAGE = "user_gemini_api_key";
const MODEL_STORAGE = "user_gemini_model";

export const AVAILABLE_MODELS = [
  { id: "gemini-2.5-flash", name: "Gemini 2.5 Flash", desc: "Recommended (High speed & quota)" },
  { id: "gemini-3-flash-preview", name: "Gemini 3 Flash Preview", desc: "Next-gen preview model" },
  { id: "gemini-flash-latest", name: "Gemini Flash Latest", desc: "Always latest stable Flash" },
  { id: "gemini-2.5-pro", name: "Gemini 2.5 Pro", desc: "Complex reasoning & math" },
  { id: "gemini-2.0-flash", name: "Gemini 2.0 Flash", desc: "Fast & lightweight" },
  { id: "gemini-pro-latest", name: "Gemini Pro Latest", desc: "Latest stable Pro" },
];

export const DEFAULT_MODEL = "gemini-2.5-flash";

export const getStoredApiKey = () => {
  return (localStorage.getItem(KEY_STORAGE) || "").trim();
};

export const setStoredApiKey = (key) => {
  if (!key) {
    localStorage.removeItem(KEY_STORAGE);
  } else {
    localStorage.setItem(KEY_STORAGE, key.trim());
  }
};

export const removeStoredApiKey = () => {
  localStorage.removeItem(KEY_STORAGE);
};

export const getStoredModel = () => {
  return (localStorage.getItem(MODEL_STORAGE) || DEFAULT_MODEL).trim();
};

export const setStoredModel = (model) => {
  if (!model) {
    localStorage.setItem(MODEL_STORAGE, DEFAULT_MODEL);
  } else {
    localStorage.setItem(MODEL_STORAGE, model.trim());
  }
};

// Test an API key with a specific model or find a working candidate
export const verifyApiKey = async (apiKey, modelToTest) => {
  const cleanKey = (apiKey || "").trim();
  if (!cleanKey) {
    return { valid: false, error: "API Key cannot be empty." };
  }

  const modelCandidate = (modelToTest || getStoredModel() || DEFAULT_MODEL).trim();
  const testList = [
    modelCandidate,
    "gemini-2.5-flash",
    "gemini-3-flash-preview",
    "gemini-flash-latest",
    "gemini-2.0-flash",
  ].filter((v, i, a) => a.indexOf(v) === i);

  let lastError = "";

  for (const model of testList) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${cleanKey}`;
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: "hi" }],
            },
          ],
        }),
      });

      const data = await res.json().catch(() => null);

      if (res.ok) {
        setStoredModel(model);
        return { valid: true, workingModel: model };
      }

      if (res.status === 429) {
        return {
          valid: false,
          isQuota: true,
          error: "Quota / Rate Limit exceeded (429) for this API key. Please wait or use another key.",
        };
      }

      // If invalid key error, stop immediately
      if (res.status === 400 && data?.error?.message?.toLowerCase().includes("api key")) {
        return {
          valid: false,
          error: "Invalid API Key. Please verify your Google Gemini API key.",
        };
      }

      lastError = data?.error?.message || `Model ${model} returned status ${res.status}`;
    } catch (err) {
      lastError = "Network error connecting to Gemini API. Please check your internet connection.";
    }
  }

  return { valid: false, error: lastError || "Failed to verify key with supported models." };
};

export const sendGeminiMessage = async ({
  apiKey,
  model,
  message,
  history = [],
  systemInstruction = "",
}) => {
  const key = apiKey || getStoredApiKey();
  if (!key) {
    const err = new Error("NO_KEY: Please provide your Gemini API key first.");
    err.noKey = true;
    throw err;
  }

  const targetModel = (model || getStoredModel() || DEFAULT_MODEL).trim();

  // Format contents array for Gemini REST API
  const contents = [];

  if (history && history.length > 0) {
    for (const item of history) {
      const role = item.role === "ai" || item.role === "model" ? "model" : "user";
      const text = item.content || item.text;
      if (text) {
        contents.push({
          role,
          parts: [{ text }],
        });
      }
    }
  }

  contents.push({
    role: "user",
    parts: [{ text: message }],
  });

  const bodyPayload = {
    contents,
  };

  if (systemInstruction) {
    bodyPayload.systemInstruction = {
      parts: [{ text: systemInstruction }],
    };
  }

  const callModel = async (modelName) => {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${key}`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bodyPayload),
    });

    const data = await res.json().catch(() => null);

    if (res.ok) {
      const candidate = data?.candidates?.[0];
      const reply =
        candidate?.content?.parts?.[0]?.text ||
        "I could not formulate a response. Please try asking again.";
      return reply;
    }

    // Quota Exceeded
    if (res.status === 429) {
      const err = new Error(
        "API Limit Exceeded: Aapka Gemini API quota/limit khatam ho gaya hai (Quota Exhausted / Rate limit hit). Kripya thoda wait karein ya nayi API key add karein."
      );
      err.isQuota = true;
      err.status = 429;
      throw err;
    }

    // Invalid Key
    if (
      (res.status === 400 || res.status === 403 || res.status === 401) &&
      data?.error?.message?.toLowerCase().includes("api key")
    ) {
      const err = new Error(
        data?.error?.message ||
          "API Key Invalid ya Expired ho gayi hai. Kripya nayi valid Gemini API key enter karein."
      );
      err.isInvalidKey = true;
      err.status = res.status;
      throw err;
    }

    const err = new Error(data?.error?.message || `Gemini API returned status ${res.status}`);
    err.status = res.status;
    throw err;
  };

  // Try target model first, then fallback to popular alternatives if 404
  const fallbackList = [
    targetModel,
    "gemini-2.5-flash",
    "gemini-3-flash-preview",
    "gemini-flash-latest",
  ].filter((v, i, a) => a.indexOf(v) === i);

  let lastErr = null;
  for (const m of fallbackList) {
    try {
      const reply = await callModel(m);
      if (m !== targetModel) {
        setStoredModel(m);
      }
      return reply;
    } catch (err) {
      lastErr = err;
      if (err.isQuota || err.isInvalidKey) {
        throw err;
      }
      // If 404 (model not found), proceed to try next candidate in fallbackList
      if (err.status !== 404) {
        throw err;
      }
    }
  }

  throw lastErr || new Error("Failed to get response from Gemini API.");
};
