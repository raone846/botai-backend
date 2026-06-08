import axios from "axios";
import config from "../config/config.js";

class ReplicateService {
  constructor() {
    this.apiToken = config.aiServices.replicate.apiToken;
    this.baseUrl = config.aiServices.replicate.baseUrl;
    this.client = axios.create({
      baseURL: this.baseUrl,
      headers: {
        Authorization: `Bearer ${this.apiToken}`,
        "Content-Type": "application/json",
      },
    });
  }

  async generateText(prompt, model = "meta/llama-2-7b-chat") {
    try {
      const response = await this.client.post("/predictions", {
        version: model,
        input: {
          prompt: prompt,
          max_tokens: 512,
        },
      });
      return {
        success: true,
        data: response.data,
        model: "replicate",
      };
    } catch (error) {
      console.error("Replicate Error:", error.message);
      throw new Error(`Replicate API Error: ${error.message}`);
    }
  }

  async generateImage(prompt) {
    try {
      const response = await this.client.post("/predictions", {
        version: "stable-diffusion",
        input: {
          prompt: prompt,
          num_outputs: 1,
        },
      });
      return {
        success: true,
        data: response.data,
        model: "replicate",
      };
    } catch (error) {
      console.error("Replicate Image Error:", error.message);
      throw new Error(`Replicate Image API Error: ${error.message}`);
    }
  }
}

export default new ReplicateService();
