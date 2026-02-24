import type { ModelDefinitionConfig } from "../config/types.models.js";

export const BITDEERAI_BASE_URL = "https://api-inference.bitdeer.ai/v1";

export const BITDEERAI_MODEL_CATALOG: ModelDefinitionConfig[] = [
  {
    id: "deepseek-ai/DeepSeek-V3.2",
    name: "DeepSeek V3.2",
    reasoning: false,
    input: ["text"],
    contextWindow: 131072,
    maxTokens: 8192,
    cost: {
      input: 0.28,
      output: 0.42,
      cacheRead: 0.28,
      cacheWrite: 0.42,
    },
  },
  {
    id: "Qwen/Qwen3-235B-A22B",
    name: "Qwen3 235B A22B",
    reasoning: false,
    input: ["text"],
    contextWindow: 131072,
    maxTokens: 8192,
    cost: {
      input: 0.22,
      output: 0.88,
      cacheRead: 0.22,
      cacheWrite: 0.88,
    },
  },
  {
    id: "MiniMaxAI/MiniMax-M2.5",
    name: "MiniMax M2.5",
    reasoning: true,
    input: ["text"],
    contextWindow: 200000,
    maxTokens: 8192,
    cost: {
      input: 0.3,
      output: 1.2,
      cacheRead: 0.3,
      cacheWrite: 1.2,
    },
  },
  {
    id: "moonshotai/Kimi-K2.5",
    name: "Kimi K2.5",
    reasoning: false,
    input: ["text", "image"],
    contextWindow: 262144,
    maxTokens: 32768,
    cost: {
      input: 0.6,
      output: 3.0,
      cacheRead: 0.6,
      cacheWrite: 3.0,
    },
  },
  {
    id: "zai-org/GLM-5",
    name: "GLM-5",
    reasoning: true,
    input: ["text"],
    contextWindow: 131072,
    maxTokens: 8192,
    cost: {
      input: 1.0,
      output: 3.2,
      cacheRead: 1.0,
      cacheWrite: 3.2,
    },
  },
];

export function buildBitdeeraiModelDefinition(
  model: (typeof BITDEERAI_MODEL_CATALOG)[number],
): ModelDefinitionConfig {
  return {
    id: model.id,
    name: model.name,
    api: "openai-completions",
    reasoning: model.reasoning,
    input: model.input,
    cost: model.cost,
    contextWindow: model.contextWindow,
    maxTokens: model.maxTokens,
  };
}
