import type { Meta, StoryObj } from '@storybook/react';
import * as React from 'react';
import { Pagination } from './pagination';

const meta = {
  title: 'Components/Pagination',
  component: Pagination.Root,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Pagination.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

const pages = [1, 2, 3, 4, 5];

function Pages({
  current = 2,
  hrefBase,
}: {
  current?: number;
  hrefBase?: string;
}): React.ReactElement {
  return (
    <Pagination.Root label="Search results pages">
      <Pagination.List>
        <Pagination.Item>
          <Pagination.Link
            aria-label="Previous page"
            href={hrefBase ? `${hrefBase}${Math.max(1, current - 1)}` : undefined}
            disabled={current === 1}
          >
            Previous
          </Pagination.Link>
        </Pagination.Item>
        {pages.map((page) => (
          <Pagination.Item key={page}>
            <Pagination.Link
              current={page === current}
              href={hrefBase ? `${hrefBase}${page}` : undefined}
            >
              {page}
            </Pagination.Link>
          </Pagination.Item>
        ))}
        <Pagination.Item>
          <Pagination.Link
            aria-label="Next page"
            href={hrefBase ? `${hrefBase}${Math.min(pages.length, current + 1)}` : undefined}
            disabled={current === pages.length}
          >
            Next
          </Pagination.Link>
        </Pagination.Item>
      </Pagination.List>
    </Pagination.Root>
  );
}

export const Default: Story = {
  render: () => <Pages />,
};

export const Ellipsis: Story = {
  render: () => (
    <Pagination.Root label="Search results pages">
      <Pagination.List>
        <Pagination.Item>
          <Pagination.Link aria-label="Previous page">Previous</Pagination.Link>
        </Pagination.Item>
        <Pagination.Item>
          <Pagination.Link current>1</Pagination.Link>
        </Pagination.Item>
        <Pagination.Item>
          <Pagination.Link>2</Pagination.Link>
        </Pagination.Item>
        <Pagination.Item>
          <Pagination.Ellipsis />
        </Pagination.Item>
        <Pagination.Item>
          <Pagination.Link>10</Pagination.Link>
        </Pagination.Item>
        <Pagination.Item>
          <Pagination.Link aria-label="Next page">Next</Pagination.Link>
        </Pagination.Item>
      </Pagination.List>
    </Pagination.Root>
  ),
};

export const PreviousNext: Story = {
  render: () => <Pages current={1} />,
};

export const Sizes: Story = {
  render: () => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 'var(--kavo-space-4)',
      }}
    >
      <Pagination.Root label="Small pagination" size="sm">
        <Pagination.List>
          <Pagination.Item>
            <Pagination.Link current>1</Pagination.Link>
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Link>2</Pagination.Link>
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Link>3</Pagination.Link>
          </Pagination.Item>
        </Pagination.List>
      </Pagination.Root>
      <Pagination.Root label="Medium pagination">
        <Pagination.List>
          <Pagination.Item>
            <Pagination.Link current>1</Pagination.Link>
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Link>2</Pagination.Link>
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Link>3</Pagination.Link>
          </Pagination.Item>
        </Pagination.List>
      </Pagination.Root>
      <Pagination.Root label="Large pagination" size="lg">
        <Pagination.List>
          <Pagination.Item>
            <Pagination.Link current>1</Pagination.Link>
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Link>2</Pagination.Link>
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Link>3</Pagination.Link>
          </Pagination.Item>
        </Pagination.List>
      </Pagination.Root>
    </div>
  ),
};

export const Links: Story = {
  render: () => <Pages hrefBase="?page=" />,
};

export const Rtl: Story = {
  render: () => (
    <div dir="rtl">
      <Pages />
    </div>
  ),
};
