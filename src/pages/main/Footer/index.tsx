import {
  Button,
  Error,
  ErrorContainer,
  Form,
  FormContainer,
  Heading,
  Input,
  MainContainer,
} from "./styles";
import BackgrondIcon from "../../../assets/icons/bg-footer-squiggle.svg";
import { useForm } from "react-hook-form";

const Footer = () => {
  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<{
    email: string;
  }>({
    mode: "all",
  });
  function submit() {
    alert("Your Email will be Notified soon!");
    reset();
  }
  return (
    <MainContainer>
      <BackgrondIcon />
      <FormContainer>
        <Heading>Get notified when we launch</Heading>
        <ErrorContainer>
          <Form onSubmit={handleSubmit(submit)}>
            <Input
              placeholder="Email address"
              {...register("email", {
                required: {
                  value: true,
                  message: "This field is required",
                },
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Oops! That doesn’t look like an email address",
                },
              })}
              error={!!errors.email}
            />
            <Button aria-label="Get-notified">Get notified</Button>
          </Form>
          <Error>{errors.email?.message}</Error>
        </ErrorContainer>
      </FormContainer>
    </MainContainer>
  );
};

export default Footer;
