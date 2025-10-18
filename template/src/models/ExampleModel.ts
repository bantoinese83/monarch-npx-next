import { z } from 'zod';

// Example domain model with validation
export const ExampleModelSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  status: z.enum(['draft', 'published', 'archived']),
  tags: z.array(z.string()).default([]),
  metadata: z.record(z.any()).optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type ExampleModel = z.infer<typeof ExampleModelSchema>;

// Factory function for creating new instances
export function createExampleModel(data: Omit<ExampleModel, 'id' | 'createdAt' | 'updatedAt'>): ExampleModel {
  const now = new Date();
  
  return {
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
    ...data,
  };
}

// Business logic methods
export class ExampleModelClass {
  constructor(private data: ExampleModel) {}

  get id(): string {
    return this.data.id;
  }

  get title(): string {
    return this.data.title;
  }

  get status(): ExampleModel['status'] {
    return this.data.status;
  }

  get isPublished(): boolean {
    return this.data.status === 'published';
  }

  get isDraft(): boolean {
    return this.data.status === 'draft';
  }

  get isArchived(): boolean {
    return this.data.status === 'archived';
  }

  publish(): ExampleModel {
    return {
      ...this.data,
      status: 'published',
      updatedAt: new Date(),
    };
  }

  archive(): ExampleModel {
    return {
      ...this.data,
      status: 'archived',
      updatedAt: new Date(),
    };
  }

  update(updates: Partial<Pick<ExampleModel, 'title' | 'description' | 'tags' | 'metadata'>>): ExampleModel {
    return {
      ...this.data,
      ...updates,
      updatedAt: new Date(),
    };
  }

  addTag(tag: string): ExampleModel {
    const tags = [...this.data.tags];
    if (!tags.includes(tag)) {
      tags.push(tag);
    }
    
    return {
      ...this.data,
      tags,
      updatedAt: new Date(),
    };
  }

  removeTag(tag: string): ExampleModel {
    const tags = this.data.tags.filter(t => t !== tag);
    
    return {
      ...this.data,
      tags,
      updatedAt: new Date(),
    };
  }

  toJSON(): ExampleModel {
    return { ...this.data };
  }
}
