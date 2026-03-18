export const firstNameValidation = {
    required: "First name is required",
    minLength: {
        value: 3,
        message: "First name should be atleast 3 characters"
    }
}
export const lastNameValidation = {
    required: "Last name is required",
    minLength: {
        value: 3,
        message: "Last name should be atleast 3 characters"
    }
}
export const phoneNumberValidation = {
    required: "Phone number is required",
    pattern: {
      value: /^[0-9]{10}$/,
      message: "Phone number must be exactly 10 digits"
    }
  }
  
export const passwordValidation = {
    required: "Password is required",
    minLength: {
        value: 8,
        message: "Password should be at least 8 characters"
    }
}
export const emailValidation = {
    required: "Email id is required",
    pattern: {
        value: /^[a-z0-9._%+-]+@[a-z0-9]+\.[a-z]{2,}$/,
        message: "Invalid email"
    }
}
export const requiredValidation = {
    required: "This field is required"
}
export const numberValidation = {
    pattern: {
        value: /^[0-9]+$/,
        message: "Only numbers are allowed"
    }
};

export const minLength = (len) => ({
    minLength: {
        value: len,
        message: `Minimum length is ${len} characters`
    }
});
export const maxLength = (len) => ({
    maxLength: {
        value: len,
        message: `Maximum length is ${len} characters`
    }
});
export const confirmPasswordValidation = (getValues) => ({
    validate: value =>
        value === getValues("password") || "Passwords do not match"
});

