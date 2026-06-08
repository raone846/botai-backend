import axios from "axios";
import config from "../config/config.js";

class OllamaService {
  constructor() {
    this.baseUrl = config.aiServices.ollama.baseUrl;
    this.client = axios.create({
      baseURL: this.baseUrl,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }

  async generateText(prompt, model = "llama2") {
    try {
      let modelToUse = model;

      // If no explicit model provided or a generic name was given, pick the first available installed model
      if (!modelToUse || modelToUse === "ollama" || modelToUse === "llama2") {
        try {
          const tags = await this.getAvailableModels();
          if (
            tags &&
            tags.data &&
            Array.isArray(tags.data.models) &&
            tags.data.models.length > 0
          ) {
            // prefer the 'model' field, fallback to 'name'
            modelToUse = tags.data.models[0].model || tags.data.models[0].name;
          }
        } catch (e) {
          // ignore and fall back to provided model
        }
      }

      const response = await this.client.post("/api/generate", {
        model: modelToUse,
        prompt: prompt,
        stream: false,
      });
      return {
        success: true,
        data: response.data,
        model: "ollama",
      };
    } catch (error) {
      console.error("Ollama Error:", error?.response?.data || error.message);
      const details = error?.response?.data
        ? JSON.stringify(error.response.data)
        : error.message;
      throw new Error(
        `Ollama API Error: ${details}. Make sure Ollama is running at ${this.baseUrl}`,
      );
    }
  }

  async getAvailableModels() {
    try {
      const response = await this.client.get("/api/tags");
      return {
        success: true,
        data: response.data,
        model: "ollama",
      };
    } catch (error) {
      console.error("Ollama Models Error:", error.message);
      throw new Error(`Ollama Models API Error: ${error.message}`);
    }
  }
}

export default new OllamaService();
