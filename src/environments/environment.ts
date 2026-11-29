export const environment = {
    production: false,

    //Keycloak Environment
    key_URL: import.meta.env['KEY_URL'],
    key_realm: import.meta.env['KEY_REALM'],
    key_clientId: import.meta.env['KEY_CLIENTID'],

    //Express Environment
    express_SERVER: import.meta.env['EXPRESS_SERVER'],
    express_LOGIN_ENDPOINT: import.meta.env['EXPRESS_LOGIN_ENDPOINT'],
    express_KEY_ENDPOINT: import.meta.env['EXPRESS_KEY_ENDPOINT'],
};
