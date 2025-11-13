export default function (editor: any) {
  const pfx = editor.getConfig().stylePrefix;
  const modal = editor.Modal;
  const panelManager = editor.Panels;

  panelManager.addButton("options", {
    id: "ai-rewrite",
    className: `${pfx}btn-prim`,
    label: "AI Rewrite",
    command: "ai-rewrite-text",
    attributes: { title: "Rewrite text with AI" },
  });

  editor.Commands.add("ai-rewrite-text", {
    run(editor: any) {
      const selected = editor.getSelected();
      if (!selected) {
        alert("Please select a text block first");
        return;
      }

      const currentText = selected.get("content") || selected.getInnerHTML();

      const content = `
        <div class="ai-rewrite-modal">
          <h2>AI Text Rewriter</h2>
          <form id="ai-rewrite-form">
            <div class="form-group">
              <label>Current Text</label>
              <textarea name="existingContent" readonly>${currentText}</textarea>
            </div>
            <div class="form-group">
              <label>Tone</label>
              <select name="tone">
                <option value="professional">Professional</option>
                <option value="friendly">Friendly</option>
                <option value="formal">Formal</option>
                <option value="casual">Casual</option>
                <option value="enthusiastic">Enthusiastic</option>
              </select>
            </div>
            <button type="submit">Rewrite with AI</button>
          </form>
        </div>
        <style>
          .ai-rewrite-modal { padding: 20px; }
          .form-group { margin-bottom: 15px; }
          .form-group label { display: block; margin-bottom: 5px; font-weight: bold; }
          .form-group textarea, .form-group select { width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 4px; }
          .form-group textarea { min-height: 100px; resize: vertical; }
          button[type="submit"] { padding: 10px 20px; background: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer; }
          button[type="submit"]:hover { background: #0056b3; }
        </style>
      `;

      modal.setTitle("AI Text Rewriter").setContent(content).open();

      const form = modal.getContentEl().querySelector("#ai-rewrite-form");
      form?.addEventListener("submit", async (e: any) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);
        console.log("Rewriting text with AI:", data);
        modal.close();
      });
    },
  });

  panelManager.addButton("options", {
    id: "ai-suggest",
    className: `${pfx}btn-prim`,
    label: "AI Suggest",
    command: "ai-suggest-blocks",
    attributes: { title: "Get AI block suggestions" },
  });

  editor.Commands.add("ai-suggest-blocks", {
    run(editor: any) {
      const suggestions = [
        { type: "hero", label: "Add Hero Section" },
        { type: "featureGrid", label: "Add Feature Grid" },
        { type: "ctaBanner", label: "Add Call-to-Action" },
        { type: "contactSection", label: "Add Contact Section" },
      ];

      const content = `
        <div class="ai-suggestions-modal">
          <h2>AI Block Suggestions</h2>
          <p>Based on your current page, we suggest adding:</p>
          <div class="suggestions-list">
            ${suggestions
              .map(
                (s) => `
              <div class="suggestion-item">
                <h4>${s.label}</h4>
                <button class="add-block" data-type="${s.type}">Add Block</button>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
        <style>
          .ai-suggestions-modal { padding: 20px; }
          .suggestions-list { margin-top: 20px; }
          .suggestion-item { margin-bottom: 15px; padding: 15px; border: 1px solid #ddd; border-radius: 8px; }
          .suggestion-item h4 { margin: 0 0 10px 0; }
          .add-block { padding: 8px 16px; background: #28a745; color: white; border: none; border-radius: 4px; cursor: pointer; }
          .add-block:hover { background: #218838; }
        </style>
      `;

      modal.setTitle("AI Suggestions").setContent(content).open();

      modal.getContentEl().querySelectorAll(".add-block").forEach((btn: any) => {
        btn.addEventListener("click", (e: any) => {
          const blockType = e.target.dataset.type;
          console.log("Adding suggested block:", blockType);
          modal.close();
        });
      });
    },
  });
}
