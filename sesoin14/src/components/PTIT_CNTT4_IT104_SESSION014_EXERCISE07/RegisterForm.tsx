import { Component, createRef } from "react";

type Student = {
  id: number;
  name: string;
  email: string;
  password: string;
  phone?: string;
};

type State = {
  name: string;
  email: string;
  password: string;
  phone: string;
  errors: Partial<Record<"name" | "email" | "password", string>>;
  success: string;
};

export default class RegisterForm extends Component<{}, State> {
  private static readonly LS_KEY = "students";
  private nameInputRef = createRef<HTMLInputElement>();

  constructor(props: {}) {
    super(props);
    this.state = {
      name: "",
      email: "",
      password: "",
      phone: "",
      errors: {},
      success: "",
    };
  }

  componentDidMount(): void {
    this.nameInputRef.current?.focus();
  }

  private loadStudents(): Student[] {
    try {
      return JSON.parse(localStorage.getItem(RegisterForm.LS_KEY) || "[]");
    } catch {
      return [];
    }
  }

  private saveStudents(list: Student[]) {
    localStorage.setItem(RegisterForm.LS_KEY, JSON.stringify(list));
  }

  private handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    this.setState((s) => ({
      ...s,
      [name]: value,
      success: "",
      errors: { ...s.errors, [name]: "" },
    }));
  };

  private validate(): boolean {
    const { name, email, password } = this.state;
    const errors: State["errors"] = {};

    if (!name.trim()) errors.name = "Tên sinh viên không được để trống";
    if (!email.trim()) errors.email = "Email không được để trống";
    if (!password.trim()) errors.password = "Mật khẩu không được để trống";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!errors.email && !emailRegex.test(email)) {
      errors.email = "Email không hợp lệ";
    }

    const existed = this.loadStudents().some(
      (s) => s.email.toLowerCase() === email.toLowerCase()
    );
    if (!errors.email && existed) {
      errors.email = "Email đã tồn tại";
    }

    this.setState({ errors });
    return Object.keys(errors).length === 0;
  }

  private handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!this.validate()) return;

    const { name, email, password, phone } = this.state;
    const newStudent: Student = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      password,
      phone: phone.trim() || undefined,
    };

    const students = this.loadStudents();
    students.push(newStudent);
    this.saveStudents(students);

    this.setState(
      {
        name: "",
        email: "",
        password: "",
        phone: "",
        errors: {},
        success: "Đăng ký tài khoản thành công",
      },
      () => this.nameInputRef.current?.focus()
    );
  };

  render() {
    const { name, email, password, phone, errors, success } = this.state;

    return (
      <div className="card form-md">
        <h2>Đăng ký tài khoản</h2>
        <form onSubmit={this.handleSubmit}>
          <label>Tên sinh viên</label>
          <input
            ref={this.nameInputRef}
            type="text"
            name="name"
            value={name}
            onChange={this.handleChange}
            placeholder="Nhập tên sinh viên"
          />
          {errors.name && <p className="err">{errors.name}</p>}

          <label>Email</label>
          <input
            type="email"
            name="email"
            value={email}
            onChange={this.handleChange}
            placeholder="email@domain.com"
          />
          {errors.email && <p className="err">{errors.email}</p>}

          <label>Mật khẩu</label>
          <input
            type="password"
            name="password"
            value={password}
            onChange={this.handleChange}
            placeholder="••••••••"
          />
          {errors.password && <p className="err">{errors.password}</p>}

          <label>Số điện thoại</label>
          <input
            type="tel"
            name="phone"
            value={phone}
            onChange={this.handleChange}
            placeholder="Tuỳ chọn"
          />

          <button type="submit">Đăng ký</button>
          {success && <p className="ok">{success}</p>}
        </form>

        <em className="caption">Form đăng ký tài khoản</em>
      </div>
    );
  }
}
