const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

interface FetchOptions extends RequestInit {
  schoolId?: string;
}

class APIClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async request(endpoint: string, options: FetchOptions = {}) {
    const { schoolId, ...fetchOptions } = options;
    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...fetchOptions.headers,
    };

    if (schoolId) {
      headers["X-School-ID"] = schoolId;
    }

    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...fetchOptions,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: "Request failed" }));
      throw new Error(error.message || "Request failed");
    }

    return response.json();
  }

  async getPageVersions(pageId: string) {
    return this.request(`/versions/page/${pageId}`);
  }

  async restorePageVersion(versionId: string, schoolId: string) {
    return this.request(`/backups/restore/page/${versionId}`, {
      method: "POST",
      schoolId,
    });
  }

  async getBackups(schoolId: string) {
    return this.request(`/backups/${schoolId}`, { schoolId });
  }

  async createBackup(schoolId: string, type: string) {
    return this.request(`/backups/create/${schoolId}`, {
      method: "POST",
      body: JSON.stringify({ type }),
      schoolId,
    });
  }

  async restoreSiteBackup(backupId: string, schoolId: string) {
    return this.request(`/backups/restore/site/${backupId}`, {
      method: "POST",
      schoolId,
    });
  }

  async compareVersions(versionId1: string, versionId2: string) {
    return this.request(`/versions/compare/${versionId1}/${versionId2}`);
  }

  async getBilling(schoolId: string) {
    return this.request(`/billing/${schoolId}`);
  }

  async getInvoices(schoolId: string) {
    return this.request(`/billing/${schoolId}/invoices`);
  }

  async createCheckoutSession(schoolId: string, plan: string) {
    return this.request("/billing/createCheckout", {
      method: "POST",
      body: JSON.stringify({ schoolId, plan }),
    });
  }

  async manageBilling(schoolId: string) {
    return this.request("/billing/manage", {
      method: "POST",
      body: JSON.stringify({ schoolId }),
    });
  }

  async checkLimits(schoolId: string, resource: string) {
    return this.request("/billing/check-limits", {
      method: "POST",
      body: JSON.stringify({ schoolId, resource }),
    });
  }

  async createGoCardlessCustomer(schoolId: string, customerData: any) {
    return this.request("/billing/gocardless/createCustomer", {
      method: "POST",
      body: JSON.stringify({ schoolId, ...customerData }),
    });
  }

  async createGoCardlessMandate(schoolId: string) {
    return this.request("/billing/gocardless/createMandate", {
      method: "POST",
      body: JSON.stringify({ schoolId }),
    });
  }

  async completeGoCardlessMandate(schoolId: string, redirectFlowId: string) {
    return this.request("/billing/gocardless/completeMandate", {
      method: "POST",
      body: JSON.stringify({ schoolId, redirectFlowId }),
    });
  }

  async createGoCardlessSubscription(schoolId: string, plan: string) {
    return this.request("/billing/gocardless/createSubscription", {
      method: "POST",
      body: JSON.stringify({ schoolId, plan }),
    });
  }

  async getTemplates(schoolId: string, queryParams: string = "") {
    return this.request(`/templates?schoolId=${schoolId}${queryParams}`);
  }

  async getTemplate(templateId: string) {
    return this.request(`/templates/${templateId}`);
  }

  async createTemplate(schoolId: string, templateData: any) {
    return this.request("/templates", {
      method: "POST",
      body: JSON.stringify({ schoolId, ...templateData }),
    });
  }

  async deleteTemplate(templateId: string, schoolId: string) {
    return this.request(`/templates/${templateId}?schoolId=${schoolId}`, {
      method: "DELETE",
    });
  }

  async applyTemplate(pageId: string, templateId: string) {
    return this.request(`/pages/${pageId}/applyTemplate`, {
      method: "POST",
      body: JSON.stringify({ templateId }),
    });
  }

  async savePageAsTemplate(pageId: string, templateData: any) {
    return this.request(`/pages/${pageId}/saveAsTemplate`, {
      method: "POST",
      body: JSON.stringify(templateData),
    });
  }

  async generateAIPage(schoolId: string, data: any) {
    return this.request("/ai/generatePage", {
      method: "POST",
      body: JSON.stringify({ schoolId, ...data }),
    });
  }

  async generateAIBlockCopy(schoolId: string, data: any) {
    return this.request("/ai/generateBlockCopy", {
      method: "POST",
      body: JSON.stringify({ schoolId, ...data }),
    });
  }

  async generateAISEO(schoolId: string, data: any) {
    return this.request("/ai/generateSEO", {
      method: "POST",
      body: JSON.stringify({ schoolId, ...data }),
    });
  }

  async generateAIAltText(schoolId: string, imageUrl: string, context?: string) {
    return this.request("/ai/generateAltText", {
      method: "POST",
      body: JSON.stringify({ schoolId, imageUrl, context }),
    });
  }

  async generateAISummary(schoolId: string, content: string, maxSentences?: number) {
    return this.request("/ai/summarize", {
      method: "POST",
      body: JSON.stringify({ schoolId, content, maxSentences }),
    });
  }
}

export const apiClient = new APIClient(API_URL);
