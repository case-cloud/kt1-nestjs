import { Role } from '../../auth/role.enum';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Order } from './order.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

    @Column({ nullable: true })
  password?: string;

    @Column({ type: 'enum', enum: Role, default: Role.User })
  role: Role;
  
  @OneToMany(() => Order, (order) => order.user)
  orders: Order[];
}