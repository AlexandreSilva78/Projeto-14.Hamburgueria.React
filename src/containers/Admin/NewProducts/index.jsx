
import { yupResolver } from "@hookform/resolvers/yup";
import { ImageIcon } from "@phosphor-icons/react";
import { useEffect, useState } from 'react';
import { Controller, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import * as yup from "yup";
import { api } from '../../../services/api';

import {
    Container,
    Form,
    InputGroup,
    Label,
    Input,
    LabelUpload,
    Select,
    SubmitButton,
    ErroMessage,
    ContainerCheckBox,
    HelperText
} from "./styles";
import { toast } from "react-toastify";

const schema = yup
    .object({
        name: yup.string().required('Digite o nome do produto'),
        description: yup.string().required('Digite a descrição do produto'),
        price: yup
            .number()
            .positive()
            .required('Digite o preço do produto')
            .typeError("Digite o preço do produto"),
        category: yup.object().required('Escolha uma categoria'),
        offer: yup.bool(),
        file: yup.mixed()
            .test('required', 'Escolha um arquivo para continuar', value => {
                return value && value.length > 0;
            })
            .test('fileSize', 'Carregue arquivos até 5mb', (value) => {
                return value && value.length > 0 && value[0].size <= 5 * 1024 * 1024;
            })
            .test('type', 'Carregue apenas imagens em PNG ou JPEG', (value) => {
                return (
                    value &&
                    value.length > 0 && (
                        value[0].type === 'image/jpeg' || value[0].type === 'image/png')
                );
            }),
    })
    .required();

export function NewProducts() {
    const [fileName, setFileName] = useState(null)
    const [categories, setCategories] = useState([])

    const navigate = useNavigate();

    useEffect(() => {
        async function loadCategories() {
            const { data } = await api.get('/categories');

            setCategories(data);
        }
        loadCategories();
    }, []);

    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    });
    const onSubmit = async (data) => {
        const productFormData = new FormData();

        productFormData.append('name', data.name);
        productFormData.append("description", data.description);
        productFormData.append('price', Number(data.price) * 100);
        productFormData.append('category_id', Number(data.category?.id));
        productFormData.append('file', data.file[0]);
        productFormData.append('offer', Boolean(data.offer));

        await toast.promise(api.post('/products', productFormData), {
            pending: 'Adicionando produto ....',
            success: 'Produto criado com sucesso',
            error: 'Falha ao adicionar o produto, tente novamente',
        });

        setTimeout(() => {
            navigate('/admin/produtos');
        }, 2000);
    };


    return (
        <Container>
            <Form onSubmit={handleSubmit(onSubmit)}>
                <InputGroup>
                    <Label>Nome:</Label>
                    <Input type="text" placeholder="Digite o nome do produto" {...register("name")} />
                    <ErroMessage>{errors?.name}</ErroMessage>
                </InputGroup>

                <InputGroup>
                    <Label>Descrição:</Label>
                    <Input type="text" placeholder="Digite a descrição do produto" {...register("description")} />
                    <ErroMessage>{errors?.description?.message}</ErroMessage>
                </InputGroup>

                <InputGroup>
                    <Label>Preço:</Label>
                    <Input type="number" placeholder="Digite o valor do produto" {...register("price")} />
                    <HelperText>Supported format: 1900, 19,00 e 19.00</HelperText>
                    <ErroMessage>{errors?.price?.message}</ErroMessage>
                </InputGroup>

                <InputGroup>
                    <LabelUpload>
                        <ImageIcon />
                        <input
                            type='file'
                            {...register("file")}
                            accept='image/png, image/jpeg'
                            onChange={(value) => {
                                setFileName(value.target.files[0]?.name);
                                register("file").onChange(value);
                            }}
                        />
                        {fileName || "Upload do Produto Até 5Mb"}
                    </LabelUpload>
                    <ErroMessage>{errors?.file?.message}</ErroMessage>
                </InputGroup>

                <InputGroup>
                    <Label>Categoria:</Label>
                    <Controller
                        name="category"
                        control={control}
                        render={({ field }) => (
                            <Select
                                {...field}
                                options={categories}
                                getOptionLabel={(category) => category.name}
                                getOptionValue={(category) => category.id}
                                placeholder="Categorias"
                                menuPortalTarget={document.body}
                            />
                        )}
                    />
                    <ErroMessage>{errors?.category?.message}</ErroMessage>
                </InputGroup>

                <InputGroup>
                    <ContainerCheckBox>
                        <input
                            type="checkbox"
                            {...register('offer')}
                        />
                        <Label> Produto em Oferta</Label>
                    </ContainerCheckBox>
                </InputGroup>
                <SubmitButton>
                    Adicionar Produto
                </SubmitButton>
            </Form>
        </Container>
    )
}