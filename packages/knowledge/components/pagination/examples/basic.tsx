import { Pagination } from '@kavo-ui/react';
import * as React from 'react';

export function ResultsPagination(): React.ReactElement {
  return (
    <Pagination.Root label="Search results pages">
      <Pagination.List>
        <Pagination.Item>
          <Pagination.Link aria-label="Previous page" disabled>
            Prev
          </Pagination.Link>
        </Pagination.Item>
        <Pagination.Item>
          <Pagination.Link current>1</Pagination.Link>
        </Pagination.Item>
        <Pagination.Item>
          <Pagination.Link href="/results?page=2">2</Pagination.Link>
        </Pagination.Item>
        <Pagination.Item>
          <Pagination.Link href="/results?page=3">3</Pagination.Link>
        </Pagination.Item>
        <Pagination.Item>
          <Pagination.Link aria-label="Next page" href="/results?page=2">
            Next
          </Pagination.Link>
        </Pagination.Item>
      </Pagination.List>
    </Pagination.Root>
  );
}
