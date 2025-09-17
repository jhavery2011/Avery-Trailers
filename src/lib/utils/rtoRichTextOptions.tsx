import { BLOCKS, INLINES, MARKS } from "@contentful/rich-text-types";
import { ReactNode } from "react";

export const rtoRichTextOptions = {
  renderMark: {
    [MARKS.BOLD]: (text: ReactNode) => <strong>{text}</strong>,
    [MARKS.ITALIC]: (text: ReactNode) => <em>{text}</em>,
    [MARKS.UNDERLINE]: (text: ReactNode) => <u>{text}</u>,
    [MARKS.CODE]: (text: ReactNode) => <code>{text}</code>,
    [MARKS.SUPERSCRIPT]: (text: ReactNode) => <sup>{text}</sup>,
    [MARKS.SUBSCRIPT]: (text: ReactNode) => <sub>{text}</sub>,
    [MARKS.STRIKETHROUGH]: (text: ReactNode) => <s>{text}</s>,
  },
  renderNode: {
    [BLOCKS.PARAGRAPH]: (_node: any, children: ReactNode) => (
      <p className="mb-4 leading-relaxed">{children}</p>
    ),
    [BLOCKS.HEADING_1]: (_node: any, children: ReactNode) => (
      <h1 className="text-4xl font-bold mb-4">{children}</h1>
    ),
    [BLOCKS.HEADING_2]: (_node: any, children: ReactNode) => (
      <h2 className="text-3xl font-semibold mb-4">{children}</h2>
    ),
    [BLOCKS.HEADING_3]: (_node: any, children: ReactNode) => (
      <h3 className="text-2xl font-semibold mb-4">{children}</h3>
    ),
    [BLOCKS.HEADING_4]: (_node: any, children: ReactNode) => (
      <h4 className="text-xl font-semibold mb-4">{children}</h4>
    ),
    [BLOCKS.HEADING_5]: (_node: any, children: ReactNode) => (
      <h5 className="text-lg font-semibold mb-4">{children}</h5>
    ),
    [BLOCKS.HEADING_6]: (_node: any, children: ReactNode) => (
      <h6 className="text-base font-semibold mb-4">{children}</h6>
    ),
    [BLOCKS.UL_LIST]: (_node: any, children: ReactNode) => (
      <ul className="list-disc list-inside mb-4 space-y-1">{children}</ul>
    ),
    [BLOCKS.OL_LIST]: (_node: any, children: ReactNode) => (
      <ol className="list-decimal list-inside mb-4 space-y-1">{children}</ol>
    ),
    [BLOCKS.LIST_ITEM]: (_node: any, children: ReactNode) => {
      // If children is a <p>, unwrap it
      const content =
        Array.isArray(children) &&
        children.length === 1 &&
        typeof children[0] === "object" &&
        (children[0] as any).type === "p"
          ? (children[0] as any).props.children
          : children;

      return <li className="mb-1">{content}</li>;
    },
    [BLOCKS.QUOTE]: (_node: any, children: ReactNode) => (
      <blockquote className="border-l-4 border-main-blue pl-4 italic mb-4">
        {children}
      </blockquote>
    ),
    [INLINES.HYPERLINK]: (node: any, children: ReactNode) => (
      <a
        href={node.data.uri}
        target="_blank"
        rel="noopener noreferrer"
        className="text-main-blue hover:underline"
      >
        {children}
      </a>
    ),
  },
};
