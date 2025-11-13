import contactSectionEditor from "../../../shared/blocks/ContactSection/editor";

export default function (editor) {
  editor.BlockManager.add(contactSectionEditor.id, contactSectionEditor);
}
