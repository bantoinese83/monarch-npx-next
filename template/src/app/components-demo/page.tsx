'use client';

import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Skeleton, SkeletonCard, SkeletonList } from '@/components/ui/Skeleton';
import { EmptyState, EmptyDataState, EmptySearchState } from '@/components/ui/EmptyState';
import { Modal, ConfirmationModal, AlertModal } from '@/components/ui/Modal';
import { DataTable, Column } from '@/components/ui/DataTable';
import { SearchFilter, FilterConfig } from '@/components/ui/SearchFilter';
import { Form, FormField, FormLabel, FormFieldWithValidation } from '@/components/ui/Form';
import { LoadingState } from '@/components/ui/LoadingState';
import { useToastHelpers } from '@/components/ui/Toast';

// Sample data for the data table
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
];

const filterConfigs: FilterConfig[] = [
  {
    key: 'role',
    label: 'Role',
    type: 'select',
    options: [
      { value: 'admin', label: 'Admin' },
      { value: 'user', label: 'User' },
      { value: 'moderator', label: 'Moderator' },
    ],
  },
  {
    key: 'status',
    label: 'Status',
    type: 'select',
    options: [
      { value: 'active', label: 'Active' },
      { value: 'inactive', label: 'Inactive' },
    ],
  },
  {
    key: 'createdAt',
    label: 'Created Date',
    type: 'daterange',
  },
];

export default function ComponentsDemoPage() {
  const [showModal, setShowModal] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [showLoading, setShowLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterValues, setFilterValues] = useState<Record<string, any>>({});
  const [showEmptyState, setShowEmptyState] = useState(false);
  const [showSkeleton, setShowSkeleton] = useState(false);
  
  const { success, error, warning, info } = useToastHelpers();

  const handleFilterChange = (key: string, value: any) => {
    setFilterValues(prev => ({ ...prev, [key]: value }));
  };

  const handleClearFilters = () => {
    setFilterValues({});
    setSearchTerm('');
  };

  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-12">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Components Demo
            </h1>
            <p className="text-xl text-gray-600">
              A comprehensive showcase of all UI components and patterns.
            </p>
          </div>

          {/* Buttons Section */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-900">Buttons</h2>
            <div className="flex flex-wrap gap-4">
              <Button>Primary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
              <Button disabled>Disabled</Button>
            </div>
          </section>

          {/* Toast Notifications */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-900">Toast Notifications</h2>
            <div className="flex flex-wrap gap-4">
              <Button onClick={() => success('Success!', 'Operation completed successfully.')}>
                Success Toast
              </Button>
              <Button variant="outline" onClick={() => error('Error!', 'Something went wrong.')}>
                Error Toast
              </Button>
              <Button variant="outline" onClick={() => warning('Warning!', 'Please check your input.')}>
                Warning Toast
              </Button>
              <Button variant="outline" onClick={() => info('Info', 'Here is some information.')}>
                Info Toast
              </Button>
            </div>
          </section>

          {/* Modals */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-900">Modals</h2>
            <div className="flex flex-wrap gap-4">
              <Button onClick={() => setShowModal(true)}>
                Open Modal
              </Button>
              <Button variant="outline" onClick={() => setShowConfirmation(true)}>
                Confirmation Modal
              </Button>
              <Button variant="outline" onClick={() => setShowAlert(true)}>
                Alert Modal
              </Button>
            </div>
          </section>

          {/* Loading States */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-900">Loading States</h2>
            <div className="flex flex-wrap gap-4">
              <Button onClick={() => setShowSkeleton(!showSkeleton)}>
                Toggle Skeleton
              </Button>
              <Button variant="outline" onClick={() => setShowLoading(!showLoading)}>
                Toggle Loading
              </Button>
            </div>
            
            {showSkeleton && (
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Skeleton Loaders</h3>
                <SkeletonCard />
                <SkeletonList items={3} />
              </div>
            )}

            {showLoading && (
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Loading States</h3>
                <LoadingState type="card" count={3} />
              </div>
            )}
          </section>

          {/* Empty States */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-900">Empty States</h2>
            <div className="flex flex-wrap gap-4">
              <Button onClick={() => setShowEmptyState(!showEmptyState)}>
                Toggle Empty State
              </Button>
            </div>
            
            {showEmptyState && (
              <div className="space-y-4">
                <EmptyDataState />
                <EmptySearchState searchTerm="test" />
              </div>
            )}
          </section>

          {/* Data Table */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-900">Data Table</h2>
            <DataTable
              data={sampleUsers}
              columns={columns}
              searchable
              sortable
              pagination={{
                page: 1,
                limit: 10,
                total: sampleUsers.length,
                onPageChange: (page) => console.log('Page changed:', page),
                onLimitChange: (limit) => console.log('Limit changed:', limit),
              }}
              onRowClick={(row) => console.log('Row clicked:', row)}
            />
          </section>

          {/* Search and Filters */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-900">Search & Filters</h2>
            <SearchFilter
              searchValue={searchTerm}
              onSearchChange={setSearchTerm}
              filters={filterConfigs}
              filterValues={filterValues}
              onFilterChange={handleFilterChange}
              onClearFilters={handleClearFilters}
            />
          </section>

          {/* Forms */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-gray-900">Forms</h2>
            <div className="max-w-md">
              <Form>
                <FormFieldWithValidation
                  label="Name"
                  description="Enter your full name"
                  required
                >
                  <Input placeholder="John Doe" />
                </FormFieldWithValidation>
                
                <FormFieldWithValidation
                  label="Email"
                  description="Enter your email address"
                  required
                >
                  <Input type="email" placeholder="john@example.com" />
                </FormFieldWithValidation>
                
                <FormFieldWithValidation
                  label="Message"
                  description="Enter your message"
                >
                  <textarea
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    rows={4}
                    placeholder="Your message here..."
                  />
                </FormFieldWithValidation>
                
                <div className="flex justify-end space-x-3">
                  <Button variant="outline">Cancel</Button>
                  <Button>Submit</Button>
                </div>
              </Form>
            </div>
          </section>
        </div>
      </main>

      {/* Modals */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Example Modal"
        description="This is an example modal with some content."
      >
        <div className="space-y-4">
          <p>This is the modal content. You can put anything here.</p>
          <div className="flex justify-end space-x-3">
            <Button variant="outline" onClick={() => setShowModal(false)}>
              Cancel
            </Button>
            <Button onClick={() => setShowModal(false)}>
              Confirm
            </Button>
          </div>
        </div>
      </Modal>

      <ConfirmationModal
        isOpen={showConfirmation}
        onClose={() => setShowConfirmation(false)}
        onConfirm={() => {
          console.log('Confirmed!');
          setShowConfirmation(false);
        }}
        title="Confirm Action"
        description="Are you sure you want to perform this action? This cannot be undone."
        confirmText="Yes, Delete"
        variant="destructive"
      />

      <AlertModal
        isOpen={showAlert}
        onClose={() => setShowAlert(false)}
        title="Alert"
        description="This is an alert message."
        type="info"
      />

      <Footer />
    </>
  );
}
