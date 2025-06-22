
import { Sequelize, DataTypes, Model } from "sequelize";

export class Product extends Model {
  public id!: number;
  public name!: string;
  public description!: string;
  price!: number;
}

export function initProductModel(sequelize: Sequelize) {
  Product.init({
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: DataTypes.STRING,
    description: DataTypes.STRING,
    price: DataTypes.FLOAT,
  }, {
    sequelize,
    modelName: "Product",
    tableName: "Products",
    timestamps: false,
  });

  return Product;
}
