export function mapPayloadToProps(payloadBlock: any) {
  return {
    id: payloadBlock.id,
    blockType: payloadBlock.blockType,
    blockName: payloadBlock.blockName,
    ...payloadBlock,
  };
}
