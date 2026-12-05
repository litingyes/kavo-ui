import type { Meta, StoryObj } from '@storybook/react';
import { TableSelectionExample } from '@kavo-ui/knowledge/patterns/table-selection/examples/table-selection';
import { Table } from './table';

const meta = {
  title: 'Patterns/TableSelection',
  component: Table.Root,
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<typeof Table.Root>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TableSelection: Story = {
  render: () => <TableSelectionExample />,
};
