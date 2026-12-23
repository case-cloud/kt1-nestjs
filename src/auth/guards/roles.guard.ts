import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Role } from '../role.enum';
import { ROLES_KEY } from '../decorators/roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    // 🔍 Мини-задание 1: выводим метаданные через Reflector в консоль
    console.log('🔑 Требуемые роли:', requiredRoles);

    if (!requiredRoles) return true; // если @Roles не указан — доступ открыт

    const { user } = context.switchToHttp().getRequest();
    return requiredRoles.includes(user?.role);
  }
}