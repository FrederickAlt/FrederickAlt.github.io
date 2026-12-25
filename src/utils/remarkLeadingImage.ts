import type { Root, RootContent } from 'mdast';
import type {} from 'mdast-util-mdx';
import type { Plugin } from 'unified';

// Only look at the opening content, not at illustrations later in the article.
function leadingImage(nodes: readonly RootContent[]): string | undefined {
  for (const node of nodes) {
    switch (node.type) {
      case 'heading':
      case 'definition':
      case 'mdxjsEsm':
        continue;
      case 'text':
        if (!node.value.trim()) continue;
        return;
      case 'image':
        return node.url;
      case 'paragraph':
      case 'link':
        return leadingImage(node.children);
      case 'mdxJsxFlowElement':
      case 'mdxJsxTextElement': {
        if (node.name === 'img') {
          const src = node.attributes.find(attr => attr.type === 'mdxJsxAttribute' && attr.name === 'src');
          return src?.type === 'mdxJsxAttribute' && typeof src.value === 'string' ? src.value : undefined;
        }
        if (node.name === 'figure' || node.name === 'div' || node.name === 'a') {
          return leadingImage(node.children);
        }
        return;
      }
      default:
        return;
    }
  }
}

export const remarkLeadingImage: Plugin<[], Root> = () => (tree, file) => {
  const image = leadingImage(tree.children);
  // Public assets and absolute HTTPS URLs can be fetched by preview crawlers.
  if (!image || !/^(?:\/(?!\/)|https:\/\/)/i.test(image)) return;
  const astro = (file.data.astro ??= {});
  (astro.frontmatter ??= {}).leadingImage = image;
};
