// Permission and role-based access control utilities

export enum Role {
  ADMIN = 'admin',
  USER = 'user',
  MODERATOR = 'moderator',
  GUEST = 'guest',
}

export enum Permission {
  // User permissions
  READ_USERS = 'read:users',
  WRITE_USERS = 'write:users',
  DELETE_USERS = 'delete:users',
  
  // Content permissions
  READ_CONTENT = 'read:content',
  WRITE_CONTENT = 'write:content',
  DELETE_CONTENT = 'delete:content',
  
  // Admin permissions
  MANAGE_SYSTEM = 'manage:system',
  VIEW_ANALYTICS = 'view:analytics',
  
  // API permissions
  API_READ = 'api:read',
  API_WRITE = 'api:write',
}

// Role-based permissions mapping
export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  [Role.ADMIN]: Object.values(Permission),
  [Role.MODERATOR]: [
    Permission.READ_USERS,
    Permission.READ_CONTENT,
    Permission.WRITE_CONTENT,
    Permission.DELETE_CONTENT,
    Permission.API_READ,
    Permission.API_WRITE,
  ],
  [Role.USER]: [
    Permission.READ_CONTENT,
    Permission.WRITE_CONTENT,
    Permission.API_READ,
  ],
  [Role.GUEST]: [
    Permission.READ_CONTENT,
    Permission.API_READ,
  ],
};

export interface User {
  id: string;
  role: Role;
  permissions?: Permission[];
}

export class PermissionChecker {
  private user: User;

  constructor(user: User) {
    this.user = user;
  }

  hasRole(role: Role): boolean {
    return this.user.role === role;
  }

  hasAnyRole(roles: Role[]): boolean {
    return roles.includes(this.user.role);
  }

  hasPermission(permission: Permission): boolean {
    // Check if user has explicit permission
    if (this.user.permissions?.includes(permission)) {
      return true;
    }

    // Check if user's role has the permission
    const rolePermissions = ROLE_PERMISSIONS[this.user.role] || [];
    return rolePermissions.includes(permission);
  }

  hasAnyPermission(permissions: Permission[]): boolean {
    return permissions.some(permission => this.hasPermission(permission));
  }

  hasAllPermissions(permissions: Permission[]): boolean {
    return permissions.every(permission => this.hasPermission(permission));
  }

  canAccess(resource: string, action: string): boolean {
    const permission = `${action}:${resource}` as Permission;
    return this.hasPermission(permission);
  }

  isAdmin(): boolean {
    return this.hasRole(Role.ADMIN);
  }

  isModerator(): boolean {
    return this.hasAnyRole([Role.ADMIN, Role.MODERATOR]);
  }

  isUser(): boolean {
    return this.hasAnyRole([Role.ADMIN, Role.MODERATOR, Role.USER]);
  }
}

// Utility functions
export function createPermissionChecker(user: User): PermissionChecker {
  return new PermissionChecker(user);
}

export function checkPermission(user: User, permission: Permission): boolean {
  return createPermissionChecker(user).hasPermission(permission);
}

export function checkRole(user: User, role: Role): boolean {
  return createPermissionChecker(user).hasRole(role);
}

export function requirePermission(user: User, permission: Permission): void {
  if (!checkPermission(user, permission)) {
    throw new Error(`Insufficient permissions: ${permission}`);
  }
}

export function requireRole(user: User, role: Role): void {
  if (!checkRole(user, role)) {
    throw new Error(`Insufficient role: ${role}`);
  }
}

export function requireAnyRole(user: User, roles: Role[]): void {
  const checker = createPermissionChecker(user);
  if (!checker.hasAnyRole(roles)) {
    throw new Error(`Insufficient role. Required one of: ${roles.join(', ')}`);
  }
}

// Middleware helper for API routes
export function withPermission(permission: Permission) {
  return function (handler: Function) {
    return function (req: any, res: any, ...args: any[]) {
      const user = req.user; // Assuming user is attached to request
      
      if (!user) {
        return res.status(401).json({ error: 'Authentication required' });
      }

      try {
        requirePermission(user, permission);
        return handler(req, res, ...args);
      } catch (error) {
        return res.status(403).json({ error: error.message });
      }
    };
  };
}

export function withRole(role: Role) {
  return function (handler: Function) {
    return function (req: any, res: any, ...args: any[]) {
      const user = req.user; // Assuming user is attached to request
      
      if (!user) {
        return res.status(401).json({ error: 'Authentication required' });
      }

      try {
        requireRole(user, role);
        return handler(req, res, ...args);
      } catch (error) {
        return res.status(403).json({ error: error.message });
      }
    };
  };
}
