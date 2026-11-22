export function sendRequestFromBack(password: unknown, login: unknown) {
  try {
    let valited: string[] = [];
    valited.push(...IsNotNullOrDifferentString(login));
    valited.push(...IsNotNullOrDifferentString(password));

    valited.forEach((value) => {
      if (value.length > 0) {
        throw new Error(valited.toString());
      }
    });
  } catch (error) {
    throw new Error(error + "");
  }
}

function IsNotNullOrDifferentString(value: unknown): string[] {
  const errors: string[] = [];
  if (typeof value !== "string" || value.trim().length === 0) {
    errors.push("O campo é obrigatório e deve ser um texto válido.");
  } else {
    if (value.length > 254)
      errors.push("O campo deve ter no máximo 254 caracteres.");
    if (/\s/.test(value)) errors.push("O login não pode conter espaços.");
    if (/[\u0000-\u001F\u007F]/.test(value)) {
      errors.push("O campo não pode conter caracteres de controle.");
    }
  }
  return errors;
}
