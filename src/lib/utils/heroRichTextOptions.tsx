import { BLOCKS, MARKS, Node } from "@contentful/rich-text-types";

export const richTextOptions = {
  renderMark: {
    [MARKS.UNDERLINE]: (text: React.ReactNode) => (
      <span className="underline-accent">{text}</span>
    ),
  },
  renderNode: {
    [BLOCKS.HEADING_1]: (node: Node, children: React.ReactNode) => (
      <h1 className="text-4xl md:text-6xl font-bold">{children}</h1>
    ),
  },
};
