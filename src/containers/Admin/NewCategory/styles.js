import styled from 'styled-components'
import { Button } from '../../../components'

export const Container = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
`

export const Form = styled.form`
  border-radius: 20px;
  background-color: ${(props) => props.theme.black};
  padding: 32px;
  width: 100%;
  max-width: 380px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`

export const Title = styled.h1`
  color: ${(props) => props.theme.white};
  text-align: center;
  margin-bottom: 20px;
`

export const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`

export const Label = styled.label`
  color: ${(props) => props.theme.white};
  font-size: 14px;
`

export const Input = styled.input`
  width: 100%;
  height: 48px;
  border-radius: 5px;
  padding: 0 12px;
  border: none;
`

export const LabelUpload = styled.label`
  cursor: pointer;
  border: 1px dashed ${(props) => props.theme.white};
  border-radius: 5px;
  padding: 10px;
  display: flex;
  align-items: center;
  color: ${(props) => props.theme.white};
  margin-top: 20px;

  > svg {
    width: 20px;
    height: 20px;
    fill: ${(props) => props.theme.white};
    margin-right: 6px;
  }

  input {
    display: none;
  }
`

export const SubmitButton = styled(Button)`
  margin-top: 40px;
`

export const ErrorMessage = styled.span`
  color: ${(props) => props.theme.darkRed};
  font-size: 14px;
  font-weight: 600;
`
