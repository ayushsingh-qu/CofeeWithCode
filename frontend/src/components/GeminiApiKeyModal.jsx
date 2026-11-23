import React, { useState, useEffect } from "react";
import { Key, Check, AlertCircle, Eye, EyeOff, ExternalLink, X, Trash2, Cpu } from "lucide-react";
import {
  getStoredApiKey,
  setStoredApiKey,
  removeStoredApiKey,
  getStoredModel,
  setStoredModel,
  verifyApiKey,
  AVAILABLE_MODELS,
  DEFAULT_MODEL,
} from "../utils/geminiService";

const GeminiApiKeyModal = ({ isOpen, onClose, onKeySaved }) => {
  const [apiKey, setApiKey] = useState("");
  const [selectedModel, setSelectedModel] = useState(DEFAULT_MODEL);
  const [customModel, setCustomModel] = useState("");
  const [isCustom, setIsCustom] = useState(false);
  const [showKey, setShowKey] = useState(false);
  const [status, setStatus] = useState("idle"); // 'idle' | 'verifying' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState("");
  const [successModel, setSuccessModel] = useState("");
  const [hasExistingKey, setHasExistingKey] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const existingKey = getStoredApiKey();
      const existingModel = getStoredModel();

      if (existingKey) {
        setApiKey(existingKey);
        setHasExistingKey(true);
      } else {
        setApiKey("");
        setHasExistingKey(false);
      }

      const match = AVAILABLE_MODELS.find((m) => m.id === existingModel);
      if (match) {
        setSelectedModel(existingModel);
        setIsCustom(false);
        setCustomModel("");
      } else if (existingModel) {
        setSelectedModel("custom");
        setIsCustom(true);
        setCustomModel(existingModel);
      } else {
        setSelectedModel(DEFAULT_MODEL);
        setIsCustom(false);
      }

      setStatus("idle");
      setErrorMessage("");
      setSuccessModel("");
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleVerifyAndSave = async (e) => {
    e?.preventDefault();
    const cleanKey = apiKey.trim();
    if (!cleanKey) {
      setErrorMessage("Please enter your Gemini API key.");
      setStatus("error");
      return;
    }

    const modelToUse = (isCustom ? customModel : selectedModel).trim() || DEFAULT_MODEL;

    setStatus("verifying");
    setErrorMessage("");
    setSuccessModel("");

    const result = await verifyApiKey(cleanKey, modelToUse);

    if (result.valid) {
      setStoredApiKey(cleanKey);
      setStoredModel(result.workingModel || modelToUse);
      setStatus("success");
      setSuccessModel(result.workingModel || modelToUse);
      setHasExistingKey(true);

      if (onKeySaved) {
        onKeySaved({ key: cleanKey, model: result.workingModel || modelToUse });
      }

      setTimeout(() => {
        onClose();
      }, 1300);
    } else {
      setStatus("error");
      setErrorMessage(result.error || "Failed to verify key. Please check and try again.");
    }
  };

  const handleRemove = () => {
    removeStoredApiKey();
    setApiKey("");
    setHasExistingKey(false);
    setStatus("idle");
    setErrorMessage("");
    if (onKeySaved) onKeySaved({ key: "", model: DEFAULT_MODEL });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="w-full max-w-md bg-[#0f1422] border border-(--base-border) rounded-2xl shadow-2xl p-5 space-y-4 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-(--base-border)/60 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 text-orange-400 flex items-center justify-center">
              <Key size={16} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">Gemini API Settings</h3>
              <p className="text-[11px] text-slate-400">Configure personal API key & model</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition"
          >
            <X size={16} />
          </button>
        </div>

        {/* Free key link info */}
        <div className="text-xs text-slate-300 bg-[#141b2d] border border-slate-700/50 rounded-xl p-3 leading-relaxed space-y-1">
          <p>
            Enter your Google Gemini API key to interact with the AI assistant directly from your browser.
          </p>
          <a
            href="https://aistudio.google.com/app/apikey"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[11px] text-orange-400 hover:text-orange-300 font-medium underline pt-0.5"
          >
            Get a free Gemini API key from Google AI Studio <ExternalLink size={11} />
          </a>
        </div>

        {/* Form */}
        <form onSubmit={handleVerifyAndSave} className="space-y-3.5">
          {/* API Key Input */}
          <div className="space-y-1">
            <label className="text-[11px] font-medium text-slate-400">Gemini API Key</label>
            <div className="relative">
              <input
                type={showKey ? "text" : "password"}
                placeholder="AIzaSy..."
                value={apiKey}
                onChange={(e) => {
                  setApiKey(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                disabled={status === "verifying"}
                className="w-full bg-[#0a0d14] border border-(--base-border) rounded-xl px-3 py-2 pr-10 text-xs text-white placeholder-slate-600 outline-none focus:border-orange-500/80 font-mono transition"
              />
              <button
                type="button"
                onClick={() => setShowKey(!showKey)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 p-1"
                title={showKey ? "Hide key" : "Show key"}
              >
                {showKey ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>

          {/* Model Selector */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-medium text-slate-400 flex items-center gap-1">
                <Cpu size={12} className="text-orange-400" />
                Gemini Model
              </label>
              <button
                type="button"
                onClick={() => {
                  setIsCustom(!isCustom);
                  if (!isCustom) setSelectedModel("custom");
                  else setSelectedModel(DEFAULT_MODEL);
                }}
                className="text-[10px] text-orange-400 hover:underline"
              >
                {isCustom ? "Choose standard model" : "Enter custom model ID"}
              </button>
            </div>

            {isCustom ? (
              <input
                type="text"
                placeholder="e.g. gemini-2.5-flash, gemini-3-flash-preview..."
                value={customModel}
                onChange={(e) => setCustomModel(e.target.value)}
                disabled={status === "verifying"}
                className="w-full bg-[#0a0d14] border border-(--base-border) rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 outline-none focus:border-orange-500/80 font-mono"
              />
            ) : (
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                disabled={status === "verifying"}
                className="w-full bg-[#0a0d14] border border-(--base-border) rounded-xl px-2.5 py-2 text-xs text-white outline-none focus:border-orange-500/80"
              >
                {AVAILABLE_MODELS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} — {m.desc}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Status feedback */}
          {status === "verifying" && (
            <div className="flex items-center gap-2 text-xs text-orange-400 py-1">
              <div className="w-3.5 h-3.5 border-2 border-orange-500 border-t-transparent rounded-full animate-spin" />
              <span>Verifying API key & model with Google Gemini...</span>
            </div>
          )}

          {status === "success" && (
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-2 font-medium">
              <Check size={14} className="shrink-0" />
              <span>
                Verified & connected with <strong>{successModel}</strong>!
              </span>
            </div>
          )}

          {status === "error" && (
            <div className="flex items-start gap-1.5 text-xs text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-lg p-2 leading-relaxed">
              <AlertCircle size={14} className="shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex items-center justify-between pt-1">
            {hasExistingKey ? (
              <button
                type="button"
                onClick={handleRemove}
                className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-rose-400 transition"
              >
                <Trash2 size={13} />
                <span>Remove Key</span>
              </button>
            ) : (
              <div />
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-3 py-1.5 rounded-lg border border-(--base-border) hover:bg-slate-800 text-xs text-slate-300 transition"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={status === "verifying" || !apiKey.trim()}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-xs font-medium text-white shadow-sm transition active:scale-95"
              >
                {status === "verifying" ? "Checking..." : "Check & Save"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default GeminiApiKeyModal;
