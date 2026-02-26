import { DataTypes } from 'sequelize';
import { Table, Column, Model } from 'sequelize-typescript';

@Table({
    tableName: 'student',
    timestamps: false,
})
export class Student extends Model {
    @Column({
        type: DataTypes.STRING(100),
        allowNull: false,
    })
    firstname: string;

    @Column({
        type: DataTypes.STRING(100),
        allowNull: false,
    })
    lastname: string;

    @Column({
        type: DataTypes.INTEGER,
        allowNull: false,
    })
    age: number;

    @Column({
        type: DataTypes.STRING(200),
        allowNull: true,
    })
    hobby: string;

    @Column({
        defaultValue: false,
    })
    isActive: boolean;
} 