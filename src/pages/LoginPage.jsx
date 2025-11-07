import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { Input, Button, Layout } from "../components/common";
import { ROUTES } from "../constants/routes";

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const result = await login(email, password);

    if (result.success) {
      alert("로그인 성공!");
      navigate(ROUTES.MAIN);
    } else {
      alert(result.error || "로그인 실패. 아이디와 비밀번호를 확인하세요.");
    }
  };

  return (
    <Layout>
      <Input
        label="아이디"
        type="text"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <Input
        label="비밀번호"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <Button variant="primary" onClick={handleLogin}>
        로그인
      </Button>
      <Button onClick={() => navigate(ROUTES.SIGNUP)}>
        회원가입
      </Button>
    </Layout>
  );
};
