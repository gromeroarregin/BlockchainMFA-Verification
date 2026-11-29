export const environment = {
    production: false,

    //Keycloak Environment
    key_URL: import.meta.env['NG_APP_KEY_URL'],
    key_realm: import.meta.env['NG_APP_KEY_REALM'],
    key_clientId: import.meta.env['NG_APP_KEY_CLIENT_ID'],

    //Express Environment
    express_SERVER: import.meta.env['NG_APP_EXPRESS_SERVER'],
    express_LOGIN_ENDPOINT: import.meta.env['NG_APP_EXPRESS_LOGIN_ENDPOINT'],
    express_KEY_ENDPOINT: import.meta.env['NG_APP_EXPRESS_KEY_ENDPOINT'],
};
