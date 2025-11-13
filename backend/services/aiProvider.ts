import axios from "axios";

interface AIMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

interface AIProviderConfig {
  provider: "openai" | "anthropic" | "custom";
  apiKey: string;
  endpoint?: string;
}

class AIProvider {
  private config: AIProviderConfig;

  constructor() {
    const provider = (process.env.AI_PROVIDER || "openai") as AIProviderConfig["provider"];

    this.config = {
      provider,
      apiKey: this.getApiKey(provider),
      endpoint: this.getEndpoint(provider),
    };
  }

  private getApiKey(provider: string): string {
    switch (provider) {
      case "openai":
        return process.env.OPENAI_API_KEY || "";
      case "anthropic":
        return process.env.ANTHROPIC_API_KEY || "";
      case "custom":
        return process.env.CUSTOM_AI_KEY || "";
      default:
        throw new Error(`Unknown AI provider: ${provider}`);
    }
  }

  private getEndpoint(provider: string): string {
    switch (provider) {
      case "openai":
        return "https://api.openai.com/v1/chat/completions";
      case "anthropic":
        return "https://api.anthropic.com/v1/messages";
      case "custom":
        return process.env.CUSTOM_AI_ENDPOINT || "";
      default:
        throw new Error(`Unknown AI provider: ${provider}`);
    }
  }

  async generateCompletion(messages: AIMessage[], options: any = {}): Promise<string> {
    try {
      if (this.config.provider === "openai") {
        return await this.openaiCompletion(messages, options);
      } else if (this.config.provider === "anthropic") {
        return await this.anthropicCompletion(messages, options);
      } else {
        return await this.customCompletion(messages, options);
      }
    } catch (error: any) {
      console.error("AI Provider Error:", error.response?.data || error.message);
      throw new Error("Failed to generate AI completion");
    }
  }

  private async openaiCompletion(messages: AIMessage[], options: any): Promise<string> {
    const response = await axios.post(
      this.config.endpoint!,
      {
        model: options.model || "gpt-4",
        messages,
        temperature: options.temperature || 0.7,
        max_tokens: options.maxTokens || 2000,
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.config.apiKey}`,
        },
      }
    );

    return response.data.choices[0].message.content;
  }

  private async anthropicCompletion(messages: AIMessage[], options: any): Promise<string> {
    const systemMessage = messages.find((m) => m.role === "system");
    const userMessages = messages.filter((m) => m.role !== "system");

    const response = await axios.post(
      this.config.endpoint!,
      {
        model: options.model || "claude-3-sonnet-20240229",
        max_tokens: options.maxTokens || 2000,
        system: systemMessage?.content || "",
        messages: userMessages.map((m) => ({
          role: m.role,
          content: m.content,
        })),
      },
      {
        headers: {
          "Content-Type": "application/json",
          "x-api-key": this.config.apiKey,
          "anthropic-version": "2023-06-01",
        },
      }
    );

    return response.data.content[0].text;
  }

  private async customCompletion(messages: AIMessage[], options: any): Promise<string> {
    const response = await axios.post(
      this.config.endpoint!,
      {
        messages,
        ...options,
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.config.apiKey}`,
        },
      }
    );

    return response.data.choices?.[0]?.message?.content || response.data.content;
  }
}

export default new AIProvider();
