import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Modal, ConfirmationModal, AlertModal } from './Modal';
import { Button } from './Button';

const meta: Meta<typeof Modal> = {
  title: 'UI/Modal',
  component: Modal,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    isOpen: {
      control: { type: 'boolean' },
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg', 'xl', 'full'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Wrapper component for interactive stories
const ModalWrapper = (args: any) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
      <Modal {...args} isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Modal Title</h2>
          <p>This is the modal content. You can put anything here.</p>
          <div className="flex justify-end space-x-3">
            <Button variant="outline" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsOpen(false)}>
              Confirm
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export const Default: Story = {
  render: (args) => <ModalWrapper {...args} />,
  args: {
    title: 'Example Modal',
    description: 'This is an example modal with some content.',
  },
};

export const Small: Story = {
  render: (args) => <ModalWrapper {...args} />,
  args: {
    title: 'Small Modal',
    description: 'This is a small modal.',
    size: 'sm',
  },
};

export const Large: Story = {
  render: (args) => <ModalWrapper {...args} />,
  args: {
    title: 'Large Modal',
    description: 'This is a large modal with more content.',
    size: 'lg',
  },
};

export const FullScreen: Story = {
  render: (args) => <ModalWrapper {...args} />,
  args: {
    title: 'Full Screen Modal',
    description: 'This modal takes up the full screen.',
    size: 'full',
  },
};

// Confirmation Modal Stories
const ConfirmationWrapper = (args: any) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <>
      <Button variant="destructive" onClick={() => setIsOpen(true)}>
        Delete Item
      </Button>
      <ConfirmationModal
        {...args}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onConfirm={() => {
          console.log('Confirmed!');
          setIsOpen(false);
        }}
      />
    </>
  );
};

export const Confirmation: Story = {
  render: (args) => <ConfirmationWrapper {...args} />,
  args: {
    title: 'Delete Item',
    description: 'Are you sure you want to delete this item? This action cannot be undone.',
    confirmText: 'Delete',
    variant: 'destructive',
  },
};

// Alert Modal Stories
const AlertWrapper = (args: any) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Show Alert</Button>
      <AlertModal
        {...args}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
};

export const Alert: Story = {
  render: (args) => <AlertWrapper {...args} />,
  args: {
    title: 'Information',
    description: 'This is an informational alert message.',
    type: 'info',
  },
};

export const SuccessAlert: Story = {
  render: (args) => <AlertWrapper {...args} />,
  args: {
    title: 'Success!',
    description: 'Your action was completed successfully.',
    type: 'success',
  },
};

export const WarningAlert: Story = {
  render: (args) => <AlertWrapper {...args} />,
  args: {
    title: 'Warning',
    description: 'Please review your input before proceeding.',
    type: 'warning',
  },
};

export const ErrorAlert: Story = {
  render: (args) => <AlertWrapper {...args} />,
  args: {
    title: 'Error',
    description: 'Something went wrong. Please try again.',
    type: 'error',
  },
};
