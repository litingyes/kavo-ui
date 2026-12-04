import type { Meta, StoryObj } from '@storybook/react';
import { DataTableExample } from '@kavo-ui/knowledge/patterns/data-table/examples/basic';
import { Table } from './table';

const meta = {
  title: 'Patterns/DataTable',
  component: Table.Root,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Table.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DataTable: Story = {
  render: () => <DataTableExample />,
};
