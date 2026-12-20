import getReadingTime from 'reading-time';
import { toString } from 'mdast-util-to-string';
import type { RehypePlugin, RemarkPlugin } from '@astrojs/markdown-remark';
import { releaseDates } from '../data/sniparc-release-dates';

export const readingTimeRemarkPlugin: RemarkPlugin = () => {
  return function (tree, file) {
    const textOnPage = toString(tree);
    const readingTime = Math.ceil(getReadingTime(textOnPage).minutes);

    if (typeof file?.data?.astro?.frontmatter !== 'undefined') {
      file.data.astro.frontmatter.readingTime = readingTime;
    }
  };
};

export const responsiveTablesRehypePlugin: RehypePlugin = () => {
  return function (tree) {
    if (!tree.children) return;

    for (let i = 0; i < tree.children.length; i++) {
      const child = tree.children[i];

      if (child.type === 'element' && child.tagName === 'table') {
        tree.children[i] = {
          type: 'element',
          tagName: 'div',
          properties: {
            style: 'overflow:auto',
          },
          children: [child],
        };

        i++;
      }
    }
  };
};

const releaseDateFormat = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Asia/Shanghai',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

export const releaseDatesRehypePlugin: RehypePlugin = () => {
  return function (tree, file) {
    if (file.data.astro?.frontmatter?.showReleaseDates !== true) return;

    tree.children = tree.children.map((heading) => {
      if (heading.type !== 'element' || heading.tagName !== 'h2') return heading;
      const first = heading.children[0];
      if (first?.type !== 'text') return heading;
      const version = first.value.match(/^v\d+\.\d+\.\d+\b/)?.[0];
      if (!version) return heading;
      const publishedAt = releaseDates[version];
      if (!publishedAt) return heading;

      return {
        type: 'element',
        tagName: 'div',
        properties: {
          className: ['release-heading'],
          // Keep short links like #v842 when a milestone is added to a release title.
          id: first.value.startsWith(version + ' — ') ? version.replaceAll('.', '') : undefined,
        },
        children: [
          heading,
          {
            type: 'element',
            tagName: 'time',
            properties: { dateTime: publishedAt },
            children: [{ type: 'text', value: releaseDateFormat.format(new Date(publishedAt)) }],
          },
        ],
      };
    });
  };
};
