
import { yupResolver } from "@hookform/resolvers/yup";
import { ImagesIcon } from "@phosphor-icons/react";
import { useEffect, useState } from 'react';
import { Controller, useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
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
    ErroMessage,
    ContainerCheckBox
} from "./styles";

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
    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [categories, setCategories] = useState([]);
    const [fileName, setFileName] = useState(null);

    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    });

    async function loadProduct() {
        try {
            const { data } = await api.get(`/products/${id}`);
            setProduct(data);
        } catch (err) {
            console.log("Erro ao carregar produto:", err);
            toast.error("Erro ao carregar produto");
        }
    }

    async function loadCategories() {
        const { data } = await api.get('/categories');
        setCategories(data);
    }

    useEffect(() => {
        loadProduct();
        loadCategories();
    }, []);

    const onSubmit = async (data) => {
        let normalized = String(data.price).replace(",", ".").trim();

        let priceInCents;

        // Se o usuário digitou sem ponto/vírgula (ex: 1699 → 16,99 ou 855 → 8,55)
        if (!normalized.includes(".")) {
            priceInCents = Number(normalized);
        } else {
            priceInCents = Math.round(Number(normalized) * 100);
        }

        const productFormData = new FormData();
        productFormData.append("name", data.name);
        productFormData.append("description", data.description);
        productFormData.append("price", priceInCents);
        productFormData.append("category_id", data.category.id);
        if (data.file?.length > 0) {
            productFormData.append("file", data.file[0]);
        }
        productFormData.append("offer", data.offer);

        await toast.promise(
            api.put(`/products/${id}`, productFormData),
            {
                pending: "Editando produto...",
                success: "Produto editado com sucesso!",
                error: "Falha ao editar o produto",
            }
        );

        navigate('/admin/produtos');
    };

    if (!product) {
        return (
            <p style={{ color: "#fff", textAlign: "center" }}>
                Carregando produto...
            </p>
        );
    }

    return (
        <Container>
            <Form onSubmit={handleSubmit(onSubmit)}>
                <InputGroup>
                    <Label>Nome:</Label>
                    <Input type="text" defaultValue={product.name} {...register("name")} />
                    <ErroMessage>{errors?.name?.message}</ErroMessage>
                </InputGroup>

                <InputGroup>
                    <Label>Descrição:</Label>
                    <Input type="text" defaultValue={product?.description} {...register("description")} />
                    <ErroMessage>{errors?.description?.message}</ErroMessage>
                </InputGroup>

                <InputGroup>
                    <Label>Preço:</Label>
                    <Input type="number" defaultValue={product.price / 100} {...register("price")} />
                    <ErroMessage>{errors?.price?.message}</ErroMessage>
                </InputGroup>

                <InputGroup>
                    <LabelUpload>
                        <ImagesIcon />
                        <input
                            type="file"
                            accept="image/png, image/jpeg"
                            {...register("file")}
                            onChange={(value) => {
                                setFileName(value.target.files[0]?.name);
                            }}
                        />
                        {fileName || "Upload do Produto"}
                    </LabelUpload>
                </InputGroup>

                <InputGroup>
                    <Label>Categoria:</Label>
                    <Controller
                        name="category"
                        control={control}
                        defaultValue={product.category_info}
                        render={({ field }) => (
                            <Select
                                {...field}
                                options={categories}
                                getOptionLabel={(c) => c.name}
                                getOptionValue={(c) => c.id}
                                placeholder="Categorias"
                            />
                        )}
                    />
                </InputGroup>

                <InputGroup>
                    <ContainerCheckBox>
                        <input type="checkbox" defaultChecked={product.offer} {...register("offer")} />
                        <Label>Produto em Oferta</Label>
                    </ContainerCheckBox>
                </InputGroup>

                <SubmitButton>Editar Produto</SubmitButton>
            </Form>
        </Container>
    );
}