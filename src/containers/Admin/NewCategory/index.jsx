import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { UploadSimple } from '@phosphor-icons/react'

import { api } from '../../../services/api'

import {
  Container,
  Form,
  Title,
  InputGroup,
  Label,
  Input,
  LabelUpload,
  SubmitButton,
  ErrorMessage,
} from './styles'

export function NewCategory() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  const navigate = useNavigate()

  const onSubmit = async (data) => {
    const formData = new FormData()

    formData.append('name', data.name)
    formData.append('file', data.file[0])

    await toast.promise(
      api.post('/categories', formData),
      {
        pending: 'Criando categoria...',
        success: 'Categoria criada com sucesso!',
        error: 'Erro ao criar categoria',
      }
    )

    setTimeout(() => {
      navigate('/admin')
    }, 1500)
  }

  return (
    <Container>
      <Form onSubmit={handleSubmit(onSubmit)}>
        <Title>Nova Categoria</Title>

        <InputGroup>
          <Label>Nome da categoria</Label>
          <Input
            type="text"
            placeholder="Ex: Hambúrgueres"
            {...register('name', { required: 'Nome obrigatório' })}
          />
          {errors.name && (
            <ErrorMessage>{errors.name.message}</ErrorMessage>
          )}
        </InputGroup>

        <InputGroup>
          <LabelUpload>
            <UploadSimple />
            Selecione a imagem
            <input
              type="file"
              accept="image/*"
              {...register('file', {
                required: 'Imagem obrigatória',
              })}
            />
          </LabelUpload>

          {errors.file && (
            <ErrorMessage>{errors.file.message}</ErrorMessage>
          )}
        </InputGroup>

        <SubmitButton type="submit">
          Salvar Categoria
        </SubmitButton>
      </Form>
    </Container>
  )
}