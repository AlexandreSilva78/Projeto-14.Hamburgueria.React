import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

import { useState } from 'react';
import { EyesIcon, EyeSlashIcon } from '@phosphor-icons/react';

import Logo from '../../assets/logotipo/logo-melhorado-fundo-preto.png';
import { Button } from '../../components/Button';
import { api } from "../../services/api";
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

export function Register() {

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const navigate = useNavigate();

    const schema = yup
        .object({
            name: yup.string()
                .required('O nome é obrigatório'),
            email: yup.string()
                .email('Digite um e-mail válido')
                .required('Um e-mail válido é Obrigatório'),
            password: yup.string()
                .min(6, 'A senha deve ter no mínimo 6 caracteres')
                .required('Digite uma senha válida'),
            confirmPassword: yup.string()
                .oneOf([yup.ref('password'), null], 'As senhas devem corresponder')
                .required('Confirme sua senha'),
        })
        .required();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    })

    console.log(errors);

    const onSubmit = async (data) => {
        try {
            const { status } = await api.post(
                '/users',
                {
                    name: data.name,
                    email: data.email,
                    password: data.password,
                },
                {
                    validateStatus: () => true,
                },
            );

            if (status === 200 || status === 201) {
                setTimeout(() => {
                    navigate('/login');
                }, 2000);
                toast.success('Conta criada com sucesso! 👌');
            } else if (status === 409) {
                toast.error('E-mail já cadastrado! Faça login para continuar.😉');
            } else {
                throw new Error();
            }

        } catch (error) {
            toast.error('😭 Falha no sistema! Tente novamente.🤯');
        }
    };

    return (
        <Container>
            <LeftContainer>
                <LogoImage img src={Logo} alt='logo-sannyburguer' />
            </LeftContainer>
            <RightContainer>
                <Title>
                    Criar conta no <span> Sanny Burguer!</span>
                </Title>
                <Form onSubmit={handleSubmit(onSubmit)}>
                    <InputContainer>
                        <label>Nome:</label>
                        <input type="text" {...register("name")} />
                        <p>{errors?.name?.message}</p>
                    </InputContainer>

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
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <EyeSlashIcon size={22} /> : <EyesIcon size={22} />}
                            </button>
                        </div>
                        <p>{errors?.password?.message}</p>
                    </InputContainer>
                    <InputContainer>
                        <label>Confirmar Senha:</label>
                        <div className="password-wrapper">
                            <input
                                type={showConfirmPassword ? 'text' : 'password'}
                                {...register("confirmPassword")}
                            />

                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            >
                                {showConfirmPassword ? <EyeSlashIcon size={22} /> : <EyesIcon size={22} />}
                            </button>
                        </div>
                        <p>{errors?.confirmPassword?.message}</p>
                    </InputContainer>
                    <Button type="submit">Criar Conta</Button>
                </Form>
                <p>Já possui conta? <Link to="/login">Clique aqui.</Link></p>
            </RightContainer>
        </Container>
    );
}