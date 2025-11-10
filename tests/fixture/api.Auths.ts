import {test as base, request as pwRequest, type APIRequestContext} from '@playwright/test';

type Role = 'ADMIN' | 'USER';
const credsByRole: Record<Role, {email: string; password: string}> = {
    ADMIN: { email: 'admin@practicesoftwaretesting.com', password: 'welcome01' }, 
    USER: { email: 'customer@practicesoftwaretesting.com', password: 'welcome01' },
};

type Fixtures = {api: APIRequestContext, role: Role};

export const test = base.extend<Fixtures>({
    //agrega una opcion de test llamada role. por defecto es user
    role: [((process.env.ROLE as Role) || 'USER') , { option: true }],

    api: async ({ role, baseURL }, use) => {
        const tmp = await pwRequest.newContext({baseURL});
        // Perform login and set auth token
        const { email, password } = credsByRole[role];

        const login = await tmp.post('/users/login', { data: { email, password } });
        base.expect(login.ok()).toBeTruthy();
        const {access_token} = await login.json();

        //crea otro contecto ahora si autenticado
        const api = await pwRequest.newContext({
            baseURL,
            extraHTTPHeaders: { Authorization: `Bearer ${access_token}` },
        });

        //entrega ese api al test cuando el test termina limpia recursos (cierra el contexto)
        await use(api);
        await api.dispose();
        await tmp.dispose();
    },
});
//reeporta a expect para lo que le importes del mismo lugar que test
export const expect = base.expect;