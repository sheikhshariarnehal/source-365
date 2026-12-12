import matter from 'gray-matter';
import markdownBundle from '@/data/markdown-bundle.json';

const bundle = markdownBundle as Record<string, Record<string, string>>;

function normalizeFolder(folder: string): string {
  return folder.replace(/\\/g, '/').replace(/^\/+|\/+$/g, '');
}

const getMarkDownContent = (folder: string, slug: string) => {
  const normalizedFolder = normalizeFolder(folder);
  const content = bundle[normalizedFolder]?.[slug];
  if (content === undefined) {
    throw new Error(`Markdown file not found: ${normalizedFolder}/${slug}.md`);
  }
  return matter(content);
};

export default getMarkDownContent;
