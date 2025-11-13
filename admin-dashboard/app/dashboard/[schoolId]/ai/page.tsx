"use client";

import React, { useState } from "react";
import { Wand2, FileText, Search, Image, AlignLeft, Sparkles } from "lucide-react";
import { apiClient } from "@/lib/apiClient";
import FeatureGate from "@/components/FeatureGate";
import Modal from "@/components/Modal";
import Swal from "sweetalert2";

export default function AIPage({ params }: { params: { schoolId: string } }) {
  const [showPageGenerator, setShowPageGenerator] = useState(false);
  const [showTextRewriter, setShowTextRewriter] = useState(false);
  const [showSEOGenerator, setShowSEOGenerator] = useState(false);
  const [loading, setLoading] = useState(false);

  const [pageGenForm, setPageGenForm] = useState({
    pageTitle: "",
    tone: "professional",
    audience: "general",
  });

  const [textRewriteForm, setTextRewriteForm] = useState({
    existingContent: "",
    tone: "professional",
  });

  const [seoGenForm, setSeoGenForm] = useState({
    pageContent: "",
    schoolName: "",
    pageTitle: "",
  });

  const handleGeneratePage = async () => {
    if (!pageGenForm.pageTitle) {
      Swal.fire("Error", "Please enter a page title", "error");
      return;
    }

    setLoading(true);
    try {
      const result = await apiClient.generateAIPage(params.schoolId, pageGenForm);
      Swal.fire({
        title: "Page Generated!",
        html: `<pre>${JSON.stringify(result.blocks, null, 2)}</pre>`,
        icon: "success",
        confirmButtonText: "Create Page",
      }).then((res) => {
        if (res.isConfirmed) {
          console.log("Create page with blocks:", result.blocks);
        }
      });

      setShowPageGenerator(false);
      setPageGenForm({ pageTitle: "", tone: "professional", audience: "general" });
    } catch (error) {
      Swal.fire("Error", "Failed to generate page", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleRewriteText = async () => {
    if (!textRewriteForm.existingContent) {
      Swal.fire("Error", "Please enter text to rewrite", "error");
      return;
    }

    setLoading(true);
    try {
      const result = await apiClient.generateAIBlockCopy(params.schoolId, textRewriteForm);
      Swal.fire({
        title: "Text Improved!",
        html: `<p><strong>Original:</strong></p><p>${textRewriteForm.existingContent}</p><p><strong>Improved:</strong></p><p>${result.improvedContent}</p>`,
        icon: "success",
        confirmButtonText: "Use Improved Text",
      });

      setShowTextRewriter(false);
      setTextRewriteForm({ existingContent: "", tone: "professional" });
    } catch (error) {
      Swal.fire("Error", "Failed to rewrite text", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateSEO = async () => {
    if (!seoGenForm.pageContent) {
      Swal.fire("Error", "Please enter page content", "error");
      return;
    }

    setLoading(true);
    try {
      const result = await apiClient.generateAISEO(params.schoolId, seoGenForm);
      Swal.fire({
        title: "SEO Generated!",
        html: `<p><strong>Meta Title:</strong></p><p>${result.metaTitle}</p><p><strong>Meta Description:</strong></p><p>${result.metaDescription}</p>`,
        icon: "success",
        confirmButtonText: "Apply SEO",
      });

      setShowSEOGenerator(false);
      setSeoGenForm({ pageContent: "", schoolName: "", pageTitle: "" });
    } catch (error) {
      Swal.fire("Error", "Failed to generate SEO metadata", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <FeatureGate schoolId={params.schoolId} feature="aiAssistants">
      <div>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">AI Assistants</h1>
          <p className="text-muted-foreground mt-2">
            Powerful AI tools to help you create, improve, and optimize your content
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Wand2 className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold">Page Generator</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Generate complete page layouts with AI-powered content suggestions
            </p>
            <button
              onClick={() => setShowPageGenerator(true)}
              className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Generate Page
            </button>
          </div>

          <div className="bg-white border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <FileText className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold">Text Rewriter</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Improve your text content with AI-powered suggestions and refinements
            </p>
            <button
              onClick={() => setShowTextRewriter(true)}
              className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Rewrite Text
            </button>
          </div>

          <div className="bg-white border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <Search className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold">SEO Generator</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Generate optimized meta titles and descriptions for better search rankings
            </p>
            <button
              onClick={() => setShowSEOGenerator(true)}
              className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              Generate SEO
            </button>
          </div>

          <div className="bg-white border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-orange-100 rounded-lg">
                <Image className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold">Alt Text Generator</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Automatically generate WCAG-compliant alt text for your images
            </p>
            <button
              onClick={() => console.log("Alt text generator")}
              className="w-full px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
            >
              Generate Alt Text
            </button>
          </div>

          <div className="bg-white border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-pink-100 rounded-lg">
                <AlignLeft className="h-6 w-6 text-pink-600" />
              </div>
              <h3 className="text-lg font-semibold">Content Summarizer</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Create concise summaries of long content for better readability
            </p>
            <button
              onClick={() => console.log("Content summarizer")}
              className="w-full px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors"
            >
              Summarize Content
            </button>
          </div>

          <div className="bg-white border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-indigo-100 rounded-lg">
                <Sparkles className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="text-lg font-semibold">Block Suggestions</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Get AI-powered suggestions for blocks to add to your pages
            </p>
            <button
              onClick={() => console.log("Block suggestions")}
              className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Get Suggestions
            </button>
          </div>
        </div>

        {showPageGenerator && (
          <Modal
            open={showPageGenerator}
            onOpenChange={setShowPageGenerator}
            title="AI Page Generator"
          >
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Page Title</label>
                <input
                  type="text"
                  value={pageGenForm.pageTitle}
                  onChange={(e) => setPageGenForm({ ...pageGenForm, pageTitle: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg"
                  placeholder="e.g., About Our School"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Tone</label>
                <select
                  value={pageGenForm.tone}
                  onChange={(e) => setPageGenForm({ ...pageGenForm, tone: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg"
                >
                  <option value="professional">Professional</option>
                  <option value="friendly">Friendly</option>
                  <option value="formal">Formal</option>
                  <option value="casual">Casual</option>
                  <option value="enthusiastic">Enthusiastic</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Audience</label>
                <select
                  value={pageGenForm.audience}
                  onChange={(e) => setPageGenForm({ ...pageGenForm, audience: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg"
                >
                  <option value="general">General</option>
                  <option value="parents">Parents</option>
                  <option value="students">Students</option>
                  <option value="staff">Staff</option>
                </select>
              </div>
              <button
                onClick={handleGeneratePage}
                disabled={loading}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {loading ? "Generating..." : "Generate Page Layout"}
              </button>
            </div>
          </Modal>
        )}

        {showTextRewriter && (
          <Modal
            open={showTextRewriter}
            onOpenChange={setShowTextRewriter}
            title="AI Text Rewriter"
          >
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Existing Content</label>
                <textarea
                  value={textRewriteForm.existingContent}
                  onChange={(e) => setTextRewriteForm({ ...textRewriteForm, existingContent: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg"
                  rows={6}
                  placeholder="Paste the text you want to improve..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Tone</label>
                <select
                  value={textRewriteForm.tone}
                  onChange={(e) => setTextRewriteForm({ ...textRewriteForm, tone: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg"
                >
                  <option value="professional">Professional</option>
                  <option value="friendly">Friendly</option>
                  <option value="formal">Formal</option>
                  <option value="casual">Casual</option>
                  <option value="enthusiastic">Enthusiastic</option>
                </select>
              </div>
              <button
                onClick={handleRewriteText}
                disabled={loading}
                className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
              >
                {loading ? "Rewriting..." : "Improve Text"}
              </button>
            </div>
          </Modal>
        )}

        {showSEOGenerator && (
          <Modal
            open={showSEOGenerator}
            onOpenChange={setShowSEOGenerator}
            title="AI SEO Generator"
          >
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Page Content</label>
                <textarea
                  value={seoGenForm.pageContent}
                  onChange={(e) => setSeoGenForm({ ...seoGenForm, pageContent: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg"
                  rows={4}
                  placeholder="Paste your page content or key information..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">School Name (Optional)</label>
                <input
                  type="text"
                  value={seoGenForm.schoolName}
                  onChange={(e) => setSeoGenForm({ ...seoGenForm, schoolName: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg"
                  placeholder="e.g., Springfield Elementary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Page Title (Optional)</label>
                <input
                  type="text"
                  value={seoGenForm.pageTitle}
                  onChange={(e) => setSeoGenForm({ ...seoGenForm, pageTitle: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg"
                  placeholder="e.g., About Us"
                />
              </div>
              <button
                onClick={handleGenerateSEO}
                disabled={loading}
                className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50"
              >
                {loading ? "Generating..." : "Generate SEO Metadata"}
              </button>
            </div>
          </Modal>
        )}
      </div>
    </FeatureGate>
  );
}
