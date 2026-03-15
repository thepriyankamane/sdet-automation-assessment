//centralized testdata and error messages: to keep maintainability

export const users = {
    validUser:{
        username:"standard_user",
        password:"secret_sauce"
    },
    invalidUser:{
        username:"invalid_user",
        password:"secret_sauce"
    },
    lockoutUser:{
        username:"locked_out_user",
        password:"secret_sauce"
    },

    usernameRequiredError:
    "Epic sadface: Username is required",

    passwordRequiredError:
    "Epic sadface: Password is required",

    invalidCredsError:
    "Epic sadface: Username and password do not match any user in this service",

    lockedOutUserError:
    "Epic sadface: Sorry, this user has been locked out."

}