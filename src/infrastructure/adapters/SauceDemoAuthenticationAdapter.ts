import { $, browser } from '@wdio/globals';
import AuthenticationPort from '../../application/ports/AuthenticationPort.js';

export default class SauceDemoAuthenticationAdapter
    implements AuthenticationPort {

    async login(username: string, password: string): Promise<void> {
        await browser.url('https://www.saucedemo.com');

        await $('#user-name').setValue(username);
        await $('#password').setValue(password);
        await $('#login-button').click();
    }
}