import newsListEditor from "../../../shared/blocks/NewsList/editor";

export default function (editor) {
  editor.BlockManager.add(newsListEditor.id, newsListEditor);
}
