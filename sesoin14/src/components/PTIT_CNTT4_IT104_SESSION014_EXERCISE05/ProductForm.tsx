import React, { Component, ChangeEvent, FormEvent } from 'react';

type State = {
  productCode: string;
  productName: string;
  price: string;
  quantity: string;
};

class ProductForm extends Component<{}, State> {
  state: State = {
    productCode: '',
    productName: '',
    price: '',
    quantity: '1'
  };

  handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    this.setState({ [name]: value } as Pick<State, keyof State>);
  };

  handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const product = {
      productCode: this.state.productCode,
      productName: this.state.productName,
      price: parseFloat(this.state.price),
      quantity: parseInt(this.state.quantity)
    };
    console.log('Product:', product);
  };

  render() {
    const { productCode, productName, price, quantity } = this.state;

    return (
      <form onSubmit={this.handleSubmit} className="product-form">
        <h2>Thêm mới sản phẩm</h2>

        <input
          type="text"
          name="productCode"
          placeholder="Mã sản phẩm"
          value={productCode}
          onChange={this.handleChange}
          required
        />

        <input
          type="text"
          name="productName"
          placeholder="Tên sản phẩm"
          value={productName}
          onChange={this.handleChange}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Giá"
          value={price}
          onChange={this.handleChange}
          required
        />

        <select name="quantity" value={quantity} onChange={this.handleChange}>
          <option value="1">1</option>
          <option value="5">5</option>
          <option value="10">10</option>
          <option value="20">20</option>
        </select>

        <button type="submit">Đăng ký</button>
      </form>
    );
  }
}

export default ProductForm;
