import { Component, createRef } from "react";

type State = {
  email: string;
  password: string;
  errors: Partial<Record<"email" | "password", string>>;
  message: string;
};

type Student = {
  id: number;
  name: string;
  email: string;
  password: string;
  phone?: string;
};

export default class LoginForm extends Component<{}, State> {
  private static readonly LS_KEY = "students";
  private emailInputRef = createRef<HTMLInputElement>();

  constructor(props: {}) {
    super(props);
    this.state = {
      email: "",
      password: "",
      errors: {},
      message: "",
    };
  }

  componentDidMount() {
    this.emailInputRef.current?.focus();
  }

  private handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    this.setState((s) => ({
      ...s,
      [name]: value,
      message: "",
      errors: { ...s.errors, [name]: "" },
    }));
  };

  private validate(): boolean {
    const { email, password } = this.state;
    const errors: State["errors"] = {};

    if (!email.trim()) errors.email = "Email không được để trống";
    if (!password.trim()) errors.password = "Mật khẩu không được để trống";

    this.setState({ errors });
    return Object.keys(errors).length === 0;
  }

  private handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!this.validate()) return;

    const { email, password } = this.state;
    const list: Student[] = JSON.parse(localStorage.getItem(LoginForm.LS_KEY) || "[]");

    const found = list.find(
      (s) => s.email.toLowerCase() === email.trim().toLowerCase() && s.password === password
    );

    if (found) {
      this.setState({
        message: "Đăng nhập thành công",
        email: "",
        password: "",
        errors: {},
      });
    } else {
      this.setState({ message: "Đăng nhập thất bại" });
    }
  };

  render() {
    const { email, password, errors, message } = this.state;

    return (
      <div className="card form-md">
        <h2>Đăng nhập tài khoản</h2>

        <form onSubmit={this.handleSubmit}>
          <label>Email</label>
          <input
            ref={this.emailInputRef}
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

          <button type="submit">Đăng nhập</button>
          {message && <p className={message.includes("thành công") ? "ok" : "err"}>{message}</p>}
        </form>

        <em className="caption">Form đăng nhập tài khoản</em>
      </div>
    );
  }
}
