import axios from "axios";
import config from "../config/config.js";

class HuggingFaceService {
  constructor() {
    this.apiKey = config.aiServices.huggingFace.apiKey;
    this.baseUrl = config.aiServices.huggingFace.baseUrl;
    this.client = axios.create({
      baseURL: this.baseUrl,
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
      },
    });
  }

  async generateText(prompt, model = "gpt2") {
    try {
      const response = await this.client.post(`/models/${model}`, {
        inputs: prompt,
      });
      return {
        success: true,
        data: response.data,
        model: "huggingface",
      };
    } catch (error) {
      console.error("HuggingFace Error:", error.message);
      throw new Error(`HuggingFace API Error: ${error.message}`);
    }
  }

  async generateImage(prompt) {
    try {
      const response = await this.client.post(
        "/models/stabilityai/stable-diffusion-2",
        { inputs: prompt },
      );
      return {
        success: true,
        data: response.data,
        model: "huggingface",
      };
    } catch (error) {
      console.error("HuggingFace Image Error:", error.message);
      throw new Error(`HuggingFace Image API Error: ${error.message}`);
    }
  }
}

export default new HuggingFaceService();
