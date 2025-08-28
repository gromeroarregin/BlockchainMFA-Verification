export const environment = {
    production: false,

    //Keycloak Environment
    key_URL: 'https://one-keycloak-main.onrender.com',
    key_realm: 'BlockchainMFA',
    key_clientId: 'BlockchainMFA-Verification',

    //Express Environment
    express_SERVER: "http://localhost:3000",
    express_LOGIN_ENDPOINT: "/login",
    express_KEY_ENDPOINT: "/key",

    //Blockchain Environment
    blockchain_URL: ""
};
