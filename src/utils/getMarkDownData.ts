import matter from 'gray-matter';
import markdownBundle from '@/data/markdown-bundle.json';

interface MarkdownData {
  slug: string;
  content: string;
  [key: string]: unknown;
}

const bundle = markdownBundle as Record<string, Record<string, string>>;

function normalizeFolder(folder: string): string {
  return folder.replace(/\\/g, '/').replace(/^\/+|\/+$/g, '');
}

const getMarkDownData = <T extends MarkdownData = MarkdownData>(
  folder: string,
  reversedSort?: boolean,
  sortBy?: string,
): T[] => {
  if (!sortBy) {
    sortBy = 'title';
  }

  const normalizedFolder = normalizeFolder(folder);
  const folderEntries = bundle[normalizedFolder] ?? {};

  const postsData = Object.entries(folderEntries)
    .map(([slug, content]) => {
      try {
        const data = matter(content);
        return {
          ...data.data,
          slug,
          content: data.content,
        } as T;
      } catch (error) {
        if (process.env.NODE_ENV === 'development') {
          // eslint-disable-next-line no-console
          console.error(`Error parsing markdown file: ${normalizedFolder}/${slug}.md`, error);
        }
        return null;
      }
    })
    .filter((post): post is T => post !== null);

  const sortedPosts = postsData.toSorted((a, b) => {
    const getFieldValue = (obj: T, key: string): string => {
      const value = (obj as MarkdownData)[key];
      if (typeof value === 'string') {
        return value;
      }
      if (value === null || value === undefined) {
        return '';
      }
      if (typeof value === 'number' || typeof value === 'boolean') {
        return String(value);
      }
      return '';
    };
    const fieldA = getFieldValue(a, sortBy);
    const fieldB = getFieldValue(b, sortBy);
    return fieldA.localeCompare(fieldB);
  });
  if (reversedSort) {
    return sortedPosts.reverse();
  }
  return sortedPosts;
};

export default getMarkDownData;
