import { Column, DataType, Model, Table } from "sequelize-typescript";

@Table({
  tableName: "Producto",
})
class Product extends Model {
  @Column({
    type: DataType.STRING,
  })
  declare name: string;

  @Column({
    type: DataType.DOUBLE,
  })
  declare price: number;
}

export default Product;
