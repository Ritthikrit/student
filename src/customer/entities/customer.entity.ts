import { DataTypes } from 'sequelize';
import { Table, Column, Model } from 'sequelize-typescript';

@Table({
    tableName: 'customers', // กำหนดชื่อตารางในฐานข้อมูล
    timestamps: false,
})
export class Customer extends Model {
    @Column({
        type: DataTypes.STRING(200),
        allowNull: false,
    })
    fullname: string;

    @Column({
        defaultValue: false,
    })
    isActive: boolean;
}