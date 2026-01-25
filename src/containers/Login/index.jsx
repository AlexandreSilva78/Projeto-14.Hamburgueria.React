import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import * as yup from "yup";

import { EyesIcon, EyeSlashIcon } from '@phosphor-icons/react';
import { useState } from 'react';

import Logo from '../../assets/logotipo/logo-melhorado-fundo-preto.png';
import { Button } from '../../components/Button';
import { useUser } from "../../hooks/UserContext";
import { api } from "../../services/api.js";
import {
    Container,
    LeftContainer,
    LogoImage,
    RightContainer,
    Title,
    Form,
    InputContainer,
    Link,
} from './styles';

export function Login() {

    const navigate = useNavigate();
    const { putUserData } = useUser();
    
    const [showPassword, setShowPassword] = useState(false);

    const schema = yup
        .object({
            email: yup.string().email('Digite um e-mail válido')
                .required('Um e-mail válido é Obrigatório'),
            password: yup.string()
                .min(6, 'A senha deve ter no mínimo 6 caracteres')
                .required('Digite uma senha válida'),
        })
        .required();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    })
    const onSubmit = async (data) => {
        const { data: userData } = await toast.promise(
            api.post('/sessions', {
                email: data.email,
                password: data.password,
            }),
            {
                pending: 'Verificando seus dados...',
                success: {
                    render() {
                        setTimeout(() => {
                            if (userData?.admin) {
                                navigate('/admin/pedidos');
                            } else {
                                navigate('/');
                            }
                        }, 2000);
                        return 'Login realizado com sucesso! 👌';
                    },
                },
                error: 'Email ou senha incorretos.🤯',
            },
        );
        putUserData(userData);
    };

    return (
        <Container>
            <LeftContainer>
                <LogoImage img src={Logo} alt='logo-sannyburguer' />
            </LeftContainer>

            <RightContainer>
                <Title>
                    Olá, seja bem vindo ao <span> Sanny Burguer!</span>
                    <br />
                    Acesse sua conta com seu<span> Login e Senha.</span>.
                </Title>
                <Form onSubmit={handleSubmit(onSubmit)}>
                    <InputContainer>
                        <label>E-mail:</label>
                        <input type="email" {...register("email")} />
                        <p>{errors?.email?.message}</p>
                    </InputContainer>

                    <InputContainer>
                        <label>Senha:</label>

                        <div className="password-wrapper">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                {...register("password")}
                            />

                            <button
                                type="button"
                                className="toggle-password"
                                onClick={() => setShowPassword((prev) => !prev)}
                            >
                                {showPassword ? <EyeSlashIcon size={22} /> : <EyesIcon size={22} />}
                            </button>
                        </div>

                        <p>{errors?.password?.message}</p>
                    </InputContainer>
                    <Button type="submit">Entrar</Button>
                </Form>
                <p>Não possui conta? <Link to="/cadastro">Clique aqui.</Link></p>
            </RightContainer>
        </Container>
    );
}