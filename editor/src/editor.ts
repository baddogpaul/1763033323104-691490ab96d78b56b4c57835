import grapesjs from "grapesjs";
import "grapesjs/dist/css/grapes.min.css";
import heroBlockEditor from "../../shared/blocks/HeroBlock/editor";
import textBlockEditor from "../../shared/blocks/TextBlock/editor";
import galleryBlockEditor from "../../shared/blocks/GalleryBlock/editor";
import { loadPage, savePage } from "./api";

const urlParams = new URLSearchParams(window.location.search);
const pageId = urlParams.get("pageId");

const editor = grapesjs.init({
  container: "#gjs",
  height: "100vh",
  width: "auto",
  storageManager: false,
  panels: { defaults: [] },
  blockManager: {
    appendTo: "#blocks",
  },
  styleManager: {
    appendTo: "#styles",
    sectors: [],
  },
  layerManager: {
    appendTo: "#layers",
  },
  traitManager: {
    appendTo: "#traits",
  },
  selectorManager: {
    appendTo: "#selectors",
  },
});

editor.BlockManager.add(heroBlockEditor.id, heroBlockEditor);
editor.BlockManager.add(textBlockEditor.id, textBlockEditor);
editor.BlockManager.add(galleryBlockEditor.id, galleryBlockEditor);

editor.Panels.addPanel({
  id: "panel-top",
  el: ".panel__top",
});

editor.Panels.addPanel({
  id: "basic-actions",
  el: ".panel__basic-actions",
  buttons: [
    {
      id: "visibility",
      active: true,
      className: "btn-toggle-borders",
      label: '<i class="fa fa-clone"></i>',
      command: "sw-visibility",
    },
    {
      id: "save",
      className: "btn-save",
      label: "Save",
      command: async () => {
        if (pageId) {
          const html = editor.getHtml();
          const css = editor.getCss();
          await savePage(pageId, { html, css });
          alert("Page saved successfully!");
        }
      },
    },
  ],
});

if (pageId) {
  loadPage(pageId).then((data) => {
    if (data) {
      editor.setComponents(data.html || "");
      editor.setStyle(data.css || "");
    }
  });
}
