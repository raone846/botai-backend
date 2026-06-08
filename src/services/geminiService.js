import axios from "axios";
import config from "../config/config.js";

class GeminiService {
  constructor() {
    this.apiKey = config.aiServices.gemini.apiKey;
    this.baseUrl = config.aiServices.gemini.baseUrl;
    this.client = axios.create({
      baseURL: this.baseUrl,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }

  async generateText(prompt, model = "gemini-1.5-pro") {
    try {
      if (!this.apiKey) {
        throw new Error("Missing Google Gemini API key (GOOGLE_API_KEY).");
      }

      const response = await this.client.post(
        `/v1beta2/models/${model}:generate?key=${this.apiKey}`,
        {
          prompt: {
            text: prompt,
          },
        },
      );

      return {
        success: true,
        data: response.data,
        model: "gemini",
      };
    } catch (error) {
      console.error("Gemini Error:", error?.response?.data || error.message);
      const details = error?.response?.data
        ? JSON.stringify(error.response.data)
        : error.message;
      throw new Error(`Gemini API Error: ${details}`);
    }
  }

  async generateImage(prompt, model = "gemini-1.5-vision") {
    try {
      if (!this.apiKey) {
        throw new Error("Missing Google Gemini API key (GOOGLE_API_KEY).");
      }

      const response = await this.client.post(
        `/v1beta2/models/${model}:generate?key=${this.apiKey}`,
        {
          prompt: {
            text: prompt,
          },
        },
      );
      return {
        success: true,
        data: response.data,
        model: "gemini",
      };
    } catch (error) {
      console.error(
        "Gemini Image Error:",
        error?.response?.data || error.message,
      );
      const details = error?.response?.data
        ? JSON.stringify(error.response.data)
        : error.message;
      throw new Error(`Gemini Image API Error: ${details}`);
    }
  }
}

export default new GeminiService();
