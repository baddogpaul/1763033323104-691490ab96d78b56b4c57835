import ctaBannerEditor from "../../../shared/blocks/CTABanner/editor";

export default function (editor) {
  editor.BlockManager.add(ctaBannerEditor.id, ctaBannerEditor);
}
