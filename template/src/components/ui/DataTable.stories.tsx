import type { Meta, StoryObj } from '@storybook/react';
import { DataTable, Column } from './DataTable';

// Sample data
interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

const sampleUsers: User[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    role: 'Admin',
    status: 'active',
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    role: 'User',
    status: 'active',
    createdAt: '2024-01-16',
  },
  {
    id: '3',
    name: 'Bob Johnson',
    email: 'bob@example.com',
    role: 'Moderator',
    status: 'inactive',
    createdAt: '2024-01-17',
  },
  {
    id: '4',
    name: 'Alice Brown',
    email: 'alice@example.com',
    role: 'User',
    status: 'active',
    createdAt: '2024-01-18',
  },
  {
    id: '5',
    name: 'Charlie Wilson',
    email: 'charlie@example.com',
    role: 'Admin',
    status: 'inactive',
    createdAt: '2024-01-19',
  },
];

const columns: Column<User>[] = [
  {
    key: 'name',
    title: 'Name',
    sortable: true,
  },
  {
    key: 'email',
    title: 'Email',
    sortable: true,
  },
  {
    key: 'role',
    title: 'Role',
    sortable: true,
  },
  {
    key: 'status',
    title: 'Status',
    render: (value) => (
      <span className={`px-2 py-1 text-xs rounded-full ${
        value === 'active' 
          ? 'bg-green-100 text-green-800' 
          : 'bg-red-100 text-red-800'
      }`}>
        {value}
      </span>
    ),
  },
  {
    key: 'createdAt',
    title: 'Created',
    sortable: true,
    render: (value) => new Date(value).toLocaleDateString(),
  },
];

const meta: Meta<typeof DataTable> = {
  title: 'UI/DataTable',
  component: DataTable,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    searchable: {
      control: { type: 'boolean' },
    },
    sortable: {
      control: { type: 'boolean' },
    },
    pagination: {
      control: { type: 'object' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    data: sampleUsers,
    columns,
  },
};

export const WithSearch: Story = {
  args: {
    data: sampleUsers,
    columns,
    searchable: true,
  },
};

export const WithSorting: Story = {
  args: {
    data: sampleUsers,
    columns,
    sortable: true,
  },
};

export const WithPagination: Story = {
  args: {
    data: sampleUsers,
    columns,
    pagination: {
      page: 1,
      limit: 3,
      total: sampleUsers.length,
      onPageChange: (page) => console.log('Page changed:', page),
      onLimitChange: (limit) => console.log('Limit changed:', limit),
    },
  },
};

export const FullFeatured: Story = {
  args: {
    data: sampleUsers,
    columns,
    searchable: true,
    sortable: true,
    pagination: {
      page: 1,
      limit: 3,
      total: sampleUsers.length,
      onPageChange: (page) => console.log('Page changed:', page),
      onLimitChange: (limit) => console.log('Limit changed:', limit),
    },
    onRowClick: (row) => console.log('Row clicked:', row),
  },
};

export const Empty: Story = {
  args: {
    data: [],
    columns,
    searchable: true,
    sortable: true,
  },
};

export const Loading: Story = {
  args: {
    data: [],
    columns,
    loading: true,
    searchable: true,
    sortable: true,
  },
};
