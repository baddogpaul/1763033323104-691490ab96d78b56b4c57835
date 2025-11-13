export default function (editor: any) {
  const pfx = editor.getConfig().stylePrefix;
  const modal = editor.Modal;
  const panelManager = editor.Panels;

  panelManager.addButton("options", {
    id: "apply-template",
    className: `${pfx}btn-prim`,
    label: "Apply Template",
    command: "open-templates",
    attributes: { title: "Apply Template" },
  });

  editor.Commands.add("open-templates", {
    run(editor: any, sender: any) {
      const templates = [
        { id: "1", name: "Home Page Basic", type: "page" },
        { id: "2", name: "About Page", type: "page" },
        { id: "3", name: "Contact Page", type: "page" },
        { id: "4", name: "Hero - Image Left", type: "block" },
        { id: "5", name: "Feature Grid 3 Column", type: "block" },
      ];

      const templateList = templates
        .map(
          (template) => `
          <div class="template-item" data-id="${template.id}">
            <h4>${template.name}</h4>
            <span class="badge">${template.type}</span>
            <button class="apply-btn">Apply</button>
          </div>
        `
        )
        .join("");

      const content = `
        <div class="template-modal">
          <h2>Choose Template</h2>
          <div class="template-grid">
            ${templateList}
          </div>
        </div>
        <style>
          .template-modal { padding: 20px; }
          .template-modal h2 { margin-bottom: 20px; }
          .template-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 15px; }
          .template-item { border: 1px solid #ddd; padding: 15px; border-radius: 8px; }
          .template-item h4 { margin: 0 0 10px 0; }
          .badge { background: #007bff; color: white; padding: 4px 8px; border-radius: 4px; font-size: 12px; }
          .apply-btn { margin-top: 10px; padding: 8px 16px; background: #28a745; color: white; border: none; border-radius: 4px; cursor: pointer; }
          .apply-btn:hover { background: #218838; }
        </style>
      `;

      modal.setTitle("Templates").setContent(content).open();

      modal.getContentEl().querySelectorAll(".apply-btn").forEach((btn: any) => {
        btn.addEventListener("click", (e: any) => {
          const templateId = e.target.closest(".template-item").dataset.id;
          console.log("Applying template:", templateId);
          modal.close();
        });
      });
    },
  });

  panelManager.addButton("options", {
    id: "save-template",
    className: `${pfx}btn-prim`,
    label: "Save as Template",
    command: "save-as-template",
    attributes: { title: "Save current page as template" },
  });

  editor.Commands.add("save-as-template", {
    run(editor: any, sender: any) {
      const content = `
        <div class="save-template-modal">
          <h2>Save as Template</h2>
          <form id="save-template-form">
            <div class="form-group">
              <label>Template Name</label>
              <input type="text" name="name" required placeholder="My Awesome Template" />
            </div>
            <div class="form-group">
              <label>Description</label>
              <textarea name="description" placeholder="Brief description..."></textarea>
            </div>
            <div class="form-group">
              <label>Type</label>
              <select name="type">
                <option value="page">Page Template</option>
                <option value="block">Block Preset</option>
              </select>
            </div>
            <button type="submit">Save Template</button>
          </form>
        </div>
        <style>
          .save-template-modal { padding: 20px; }
          .form-group { margin-bottom: 15px; }
          .form-group label { display: block; margin-bottom: 5px; font-weight: bold; }
          .form-group input, .form-group textarea, .form-group select { width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 4px; }
          .form-group textarea { min-height: 80px; resize: vertical; }
          button[type="submit"] { padding: 10px 20px; background: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer; }
          button[type="submit"]:hover { background: #0056b3; }
        </style>
      `;

      modal.setTitle("Save as Template").setContent(content).open();

      const form = modal.getContentEl().querySelector("#save-template-form");
      form?.addEventListener("submit", (e: any) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);
        console.log("Saving template:", data);
        modal.close();
      });
    },
  });
}
