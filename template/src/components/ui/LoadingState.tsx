'use client';

import { Skeleton, SkeletonCard, SkeletonList, SkeletonTable } from '@/components/ui/Skeleton';
import { cn } from '@/lib/utils';

interface LoadingStateProps {
  type?: 'card' | 'list' | 'table' | 'text' | 'custom';
  count?: number;
  className?: string;
  children?: React.ReactNode;
}

export function LoadingState({ 
  type = 'card', 
  count = 3, 
  className,
  children 
}: LoadingStateProps) {
  if (children) {
    return <div className={cn('animate-pulse', className)}>{children}</div>;
  }

  switch (type) {
    case 'card':
      return (
        <div className={cn('grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6', className)}>
          {Array.from({ length: count }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      );

    case 'list':
      return (
        <div className={cn('space-y-4', className)}>
          <SkeletonList items={count} />
        </div>
      );

    case 'table':
      return (
        <div className={cn('space-y-4', className)}>
          <SkeletonTable rows={count} columns={4} />
        </div>
      );

    case 'text':
      return (
        <div className={cn('space-y-2', className)}>
          <Skeleton height={20} width="100%" />
          <Skeleton height={20} width="80%" />
          <Skeleton height={20} width="60%" />
        </div>
      );

    default:
      return null;
  }
}

// Page loading state
interface PageLoadingStateProps {
  title?: string;
  description?: string;
  className?: string;
}

export function PageLoadingState({ 
  title = 'Loading...', 
  description = 'Please wait while we load the content.',
  className 
}: PageLoadingStateProps) {
  return (
    <div className={cn('flex items-center justify-center min-h-64', className)}>
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-500">{description}</p>
      </div>
    </div>
  );
}

// Inline loading state
interface InlineLoadingStateProps {
  text?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function InlineLoadingState({ 
  text = 'Loading...', 
  size = 'md',
  className 
}: InlineLoadingStateProps) {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-6 w-6',
    lg: 'h-8 w-8',
  };

  return (
    <div className={cn('flex items-center space-x-2', className)}>
      <div className={cn('animate-spin rounded-full border-b-2 border-indigo-600', sizeClasses[size])}></div>
      <span className="text-sm text-gray-600">{text}</span>
    </div>
  );
}

// Button loading state
interface ButtonLoadingStateProps {
  loading?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function ButtonLoadingState({ 
  loading = false, 
  children, 
  className 
}: ButtonLoadingStateProps) {
  return (
    <div className={cn('flex items-center space-x-2', className)}>
      {loading && (
        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
      )}
      {children}
    </div>
  );
}

// Skeleton for specific content types
export function UserCardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn('p-6 border rounded-lg', className)}>
      <div className="flex items-center space-x-4">
        <Skeleton variant="circular" width={48} height={48} />
        <div className="space-y-2 flex-1">
          <Skeleton height={20} width="60%" />
          <Skeleton height={16} width="40%" />
        </div>
      </div>
      <div className="mt-4 space-y-2">
        <Skeleton height={16} width="100%" />
        <Skeleton height={16} width="80%" />
      </div>
    </div>
  );
}

export function PostCardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn('p-6 border rounded-lg', className)}>
      <div className="flex items-center space-x-3 mb-4">
        <Skeleton variant="circular" width={40} height={40} />
        <div className="space-y-1">
          <Skeleton height={16} width="120px" />
          <Skeleton height={14} width="80px" />
        </div>
      </div>
      <div className="space-y-3">
        <Skeleton height={20} width="100%" />
        <Skeleton height={16} width="100%" />
        <Skeleton height={16} width="90%" />
      </div>
      <div className="mt-4 flex space-x-4">
        <Skeleton height={32} width="80px" />
        <Skeleton height={32} width="80px" />
        <Skeleton height={32} width="80px" />
      </div>
    </div>
  );
}

export function StatsCardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn('p-6 border rounded-lg', className)}>
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <Skeleton height={16} width="100px" />
          <Skeleton height={24} width="80px" />
        </div>
        <Skeleton variant="circular" width={48} height={48} />
      </div>
    </div>
  );
}
