import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { Input, Button, Select, Layout } from "../components/common";
import { ROUTES } from "../constants/routes";

const GENDER_OPTIONS = [
  { value: "남", label: "남" },
  { value: "여", label: "여" },
];

export const SignupPage = () => {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
    passwordConfirm: "",
    name: "",
    group: "",
    gender: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    const { email, password, passwordConfirm, name, group, gender } = form;

    if (!email || !password || !passwordConfirm || !name || !group || !gender) {
      alert("모든 필드를 입력해주세요.");
      return false;
    }
    if (password !== passwordConfirm) {
      alert("비밀번호와 비밀번호 확인이 일치하지 않습니다.");
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    const { email, password, name, group, gender } = form;
    const result = await signup({ email, password, name, group, gender });

    if (result.success) {
      alert("회원가입이 완료되었습니다!");
      navigate(ROUTES.LOGIN);
    } else {
      alert(result.error || "회원가입 중 오류가 발생했습니다.");
    }
  };

  return (
    <Layout>
      <Input
        label="아이디"
        type="text"
        name="email"
        value={form.email}
        onChange={handleChange}
      />

      <Input
        label="비밀번호"
        type="password"
        name="password"
        value={form.password}
        onChange={handleChange}
      />

      <Input
        label="비밀번호 확인"
        type="password"
        name="passwordConfirm"
        value={form.passwordConfirm}
        onChange={handleChange}
      />

      <Input
        label="이름"
        type="text"
        name="name"
        value={form.name}
        onChange={handleChange}
      />

      <Input
        label="목장"
        type="text"
        name="group"
        value={form.group}
        onChange={handleChange}
      />

      <Select
        label="성별"
        name="gender"
        value={form.gender}
        onChange={handleChange}
        options={GENDER_OPTIONS}
        required
      />

      <Button variant="success" onClick={handleSubmit}>
        회원가입 완료
      </Button>
      <Button onClick={() => navigate(ROUTES.LOGIN)}>
        취소
      </Button>
    </Layout>
  );
};
