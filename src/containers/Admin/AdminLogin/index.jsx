import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import * as yup from "yup";
import Logo from '../../../assets/logotipo/logo-melhorado-fundo-preto.png';

import {
  Container,  
  LogoImage,
  Box,
  Title,
  Form,
  Button
} from "./styles";

import { api } from "../../../services/api";
import { useUser } from "../../../hooks/UserContext";

import { useState } from 'react';
import { EyesIcon, EyeSlashIcon } from '@phosphor-icons/react';

export function AdminLogin() {
  const navigate = useNavigate();
  const { putUserData } = useUser();

  const [showPassword, setShowPassword] = useState(false);

  const schema = yup.object({
    email: yup.string().email().required(),
    password: yup.string().min(6).required(),
  });

  const { register, handleSubmit } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    const { data: userData } = await toast.promise(
      api.post("/sessions/admin", data),
      {
        pending: "Entrando no painel...",
        success: "Login administrativo realizado!",
        error: "Credenciais inválidas",
      }
    );

    putUserData(userData);
    navigate("/admin/pedidos");
  };

  return (
    <Container>
      
        <LogoImage img src={Logo} alt='logo-sannyburguer' />
      
      <Box style={{ padding: 40 }}>
        <Title>Área Administrativa</Title>

        <Form onSubmit={handleSubmit(onSubmit)}>
          <input {...register("email")} placeholder="Email" />
          <div className="password-wrapper">
            <input
              type={showPassword ? 'text' : 'password'}
              {...register("password")}
            />

            <button
              type="button"
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeSlashIcon size={22} /> : <EyesIcon size={22} />}
            </button>
          </div>

          <Button type="submit">Entrar</Button>
        </Form>
      </Box>
    </Container>
  );
}