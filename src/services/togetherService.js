import axios from "axios";
import config from "../config/config.js";

class TogetherService {
  constructor() {
    this.apiKey = config.aiServices.together.apiKey;
    this.baseUrl = config.aiServices.together.baseUrl;
    this.client = axios.create({
      baseURL: this.baseUrl,
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        "Content-Type": "application/json",
      },
    });
  }

  async generateText(prompt, model = "meta-llama/Llama-2-7b-hf") {
    try {
      const response = await this.client.post("/inference", {
        model: model,
        prompt: prompt,
        max_tokens: 512,
        temperature: 0.7,
        top_p: 0.7,
        top_k: 50,
        repetition_penalty: 1.0,
      });
      return {
        success: true,
        data: response.data,
        model: "together",
      };
    } catch (error) {
      console.error("Together Error:", error.message);
      throw new Error(`Together API Error: ${error.message}`);
    }
  }

  async generateImage(prompt) {
    try {
      const response = await this.client.post(
        "/models/stabilityai/stable-diffusion-xl-base-1.0/run",
        {
          prompt: prompt,
        },
      );
      return {
        success: true,
        data: response.data,
        model: "together",
      };
    } catch (error) {
      console.error("Together Image Error:", error.message);
      throw new Error(`Together Image API Error: ${error.message}`);
    }
  }
}

export default new TogetherService();
