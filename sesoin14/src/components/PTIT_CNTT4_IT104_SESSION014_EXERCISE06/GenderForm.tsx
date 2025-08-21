import  { Component, type FormEvent, type ChangeEvent } from 'react';

type State = {
  selectedGender: string;
  submitted: boolean;
};

class GenderForm extends Component<{}, State> {
  state: State = {
    selectedGender: '',
    submitted: false
  };

  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({ selectedGender: e.target.value });
  };

  handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (this.state.selectedGender) {
      this.setState({ submitted: true });
    }
  };

  render() {
    const { selectedGender, submitted } = this.state;

    return (
      <div>
        {!submitted ? (
          <form onSubmit={this.handleSubmit}>
            <label>Giới tính:</label><br />
            <input type="radio" name="gender" value="Nam" onChange={this.handleChange} /> Nam<br />
            <input type="radio" name="gender" value="Nữ" onChange={this.handleChange} /> Nữ<br />
            <input type="radio" name="gender" value="Khác" onChange={this.handleChange} /> Khác<br /><br />
            <button type="submit">Submit</button>
          </form>
        ) : (
          <div>
            <p>Giới tính: {selectedGender}</p>
            <form>
              <input type="radio" name="gender" value="Nam" checked={selectedGender === "Nam"} readOnly /> Nam<br />
              <input type="radio" name="gender" value="Nữ" checked={selectedGender === "Nữ"} readOnly /> Nữ<br />
              <input type="radio" name="gender" value="Khác" checked={selectedGender === "Khác"} readOnly /> Khác<br /><br />
              <button type="button" disabled>Submit</button>
            </form>
          </div>
        )}
      </div>
    );
  }
}

export default GenderForm;
