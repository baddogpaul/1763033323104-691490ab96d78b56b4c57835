import grapesjs from "grapesjs";
import { editorConfig } from "./editorConfig";
import heroBlock from "./blocks/heroBlock";
import textBlock from "./blocks/textBlock";
import galleryBlock from "./blocks/galleryBlock";
import featureGridBlock from "./blocks/featureGridBlock";
import splitBlock from "./blocks/splitBlock";
import ctaBannerBlock from "./blocks/ctaBannerBlock";
import staffListBlock from "./blocks/staffListBlock";
import newsListBlock from "./blocks/newsListBlock";
import eventsListBlock from "./blocks/eventsListBlock";
import contactSectionBlock from "./blocks/contactSectionBlock";
import templatePanel from "./plugins/templatePanel";
import aiIntegration from "./plugins/aiIntegration";

const editor = grapesjs.init(editorConfig);

heroBlock(editor);
textBlock(editor);
galleryBlock(editor);
featureGridBlock(editor);
splitBlock(editor);
ctaBannerBlock(editor);
staffListBlock(editor);
newsListBlock(editor);
eventsListBlock(editor);
contactSectionBlock(editor);

templatePanel(editor);
aiIntegration(editor);

editor.on("load", () => {
  console.log("Editor loaded with template system and AI assistants");
});
