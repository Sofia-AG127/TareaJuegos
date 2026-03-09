import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { RoleModule } from './role/role.module';
import { PermissionModule } from './permission/permission.module';
import { RoleServiceModule } from './role-service/role-service.module';
import { RolePermissionModule } from './role-permission/role-permission.module';

@Module({
  imports: [UserModule, RoleModule, PermissionModule, RoleServiceModule, RolePermissionModule]
})
export class AuthModule {}
