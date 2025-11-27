import { AuthConfig } from 'angular-oauth2-oidc'

// CONFIGURAÇÕES CLIENTE
export const auth: AuthConfig = {
    issuer: 'https://accounts.google.com', // quem fez a autenticação
    redirectUri: window.location.origin, // aonde vai redirecionar a aplicação dps de autenticada 
    clientId: '452286757548-g72iipbtpdmet789ks5vd3rpae3p11d2.apps.googleusercontent.com', // chave gerada pelo google cloud 
    scope: 'openid profile email', // o que terá acesso
    strictDiscoveryDocumentValidation: false
}