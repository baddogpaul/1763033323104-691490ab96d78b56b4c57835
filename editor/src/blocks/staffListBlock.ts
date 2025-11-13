import staffListEditor from "../../../shared/blocks/StaffList/editor";

export default function (editor) {
  editor.BlockManager.add(staffListEditor.id, staffListEditor);
}
