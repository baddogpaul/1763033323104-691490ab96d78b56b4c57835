import React from "react";
import { Block, BlockType } from "../../shared/types/BlockTypes";
import HeroBlock from "../../shared/blocks/HeroBlock/render";
import TextBlock from "../../shared/blocks/TextBlock/render";
import GalleryBlock from "../../shared/blocks/GalleryBlock/render";

const blockComponents = {
  [BlockType.HERO]: HeroBlock,
  [BlockType.TEXT]: TextBlock,
  [BlockType.GALLERY]: GalleryBlock,
};

interface BlockRendererProps {
  blocks: Block[];
  theme?: any;
}

export default function BlockRenderer({ blocks, theme }: BlockRendererProps) {
  return (
    <div className="block-renderer">
      {blocks.map((block, index) => {
        const Component = blockComponents[block.blockType];
        if (!Component) {
          console.warn(`No component found for block type: ${block.blockType}`);
          return null;
        }

        return <Component key={block.id || index} block={block} theme={theme} />;
      })}
    </div>
  );
}
