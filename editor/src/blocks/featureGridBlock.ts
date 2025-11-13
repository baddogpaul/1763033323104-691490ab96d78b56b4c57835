import featureGridEditor from "../../../shared/blocks/FeatureGrid/editor";

export default function (editor) {
  editor.BlockManager.add(featureGridEditor.id, featureGridEditor);
}
