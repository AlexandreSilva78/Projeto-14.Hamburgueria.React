
import { yupResolver } from "@hookform/resolvers/yup";
import { Image } from "@phosphor-icons/react";
import { useEffect, useState } from 'react';
import { Controller, useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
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
    ErroMessage
} from "./styles";
import { ProductTotalPrice } from "../../../components/CartItems/styles";

const schema = yup
    .object({
        name: yup.string().required('Digite o nome do produto'),
        price: yup
            .number()
            .positive()
            .required('Digite o preço do produto')
            .typeError("Digite o preço do produto"),
        category: yup.object().required('Escolha uma categoria'),
        offer: yup.bool(),        
    });

export function EditProducts() {
    const [fileName, setFileName] = useState(null);
    const [categories, setCategories] = useState([]);

    const navigate = useNavigate();
    const {
        state: { product },
    } = useLocation();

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
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    });
    const onSubmit = async (data) => {
        const productFormData = new FormData();

        productFormData.append('name', data.name);
        productFormData.append('price', data.price * 100);
        productFormData.append('category_id', data.category.id);
        productFormData.append('file', data.file[0]);
        productFormData.append('offer', data.offer);

        await toast.promise( api.put(`/products/${product.id}`, productFormData), {
            pending: 'Editando produto ....',
            sucess: 'Produto editado com sucesso',
            error: 'Falha ao editar o produto, tente novamente',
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
                    <Input type="text" {...register("name")} defautValue={product.name} />
                    <ErroMessage>{errors?.name}</ErroMessage>
                </InputGroup>

                <InputGroup>
                    <Label>Preço:</Label>
                    <Input type="number" {...register("price")} defautValue={product.price / 100}  />
                    <ErroMessage>{errors?.price?.message}</ErroMessage>
                </InputGroup>

                <InputGroup>
                    <LabelUpload>
                        <Image />
                        <input
                            type='file'
                            {...register("file")}
                            accept='image/png. image/jpeg'
                            onChange={(value) => {
                                setFileName(value.target.files[0]?.name);
                                register("file").onChange(value);
                            }}
                        />
                        {fileName || "Upload do Produto"}
                    </LabelUpload>
                    <ErroMessage>{errors?.file?.message}</ErroMessage>
                </InputGroup>

                <InputGroup>
                    <Label>Categoria:</Label>
                    <Controller
                        name="category"
                        control={control}
                         defautValue={product.category} 
                        render={({ field }) => (
                            <Select
                                {...field}
                                options={categories}
                                getOptionLabel={(category) => category.name}
                                getOptionValue={(category) => category.id}
                                placeholder="Categorias"
                                menuPortalTarget={document.body}
                                 defautValue={product.category} 
                            />
                        )}
                    />
                    <ErroMessage>{errors?.category?.message}</ErroMessage>
                </InputGroup>

                <InputGroup>
                        <ContainerCheckBox>
                            <input 
                            type="checkbox" 
                            defaultChecked={product.offer}
                            {...register('offer')}
                             />
                            <Label> Produto em Oferta</Label>
                        </ContainerCheckBox>
                </InputGroup>
                <SubmitButton>
                    Editar Produto
                </SubmitButton>
            </Form>
        </Container>
    )
}