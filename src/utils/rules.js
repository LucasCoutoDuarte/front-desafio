// regras de formulário iguais às da API, para o erro aparecer antes do envio
export const required = (message, max = 120) => ({
  validate: (value) => value.trim() !== "" || message,
  maxLength: { value: max, message: `Use até ${max} caracteres` },
});

export const email = {
  required: "Informe seu email",
  pattern: { value: /^\S+@\S+\.\S+$/, message: "Confira o email digitado" },
};

export const newPassword = {
  minLength: { value: 8, message: "Use pelo menos 8 caracteres" },
  required: "Crie uma senha",
  // o bcrypt, usado na API, considera apenas os primeiros 72 bytes
  validate: (value) =>
    new TextEncoder().encode(value).length <= 72 || "Use uma senha mais curta",
};
