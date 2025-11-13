import eventsListEditor from "../../../shared/blocks/EventsList/editor";

export default function (editor) {
  editor.BlockManager.add(eventsListEditor.id, eventsListEditor);
}
