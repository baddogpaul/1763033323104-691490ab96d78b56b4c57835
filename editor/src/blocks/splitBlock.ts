import splitEditor from "../../../shared/blocks/Split/editor";

export default function (editor) {
  editor.BlockManager.add(splitEditor.id, splitEditor);
}
