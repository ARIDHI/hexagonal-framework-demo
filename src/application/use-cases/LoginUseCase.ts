import AuthenticationPort from '../ports/AuthenticationPort.js';

export default class LoginUseCase {
    constructor(
        private authenticationPort: AuthenticationPort
    ) {}

    async execute(username: string, password: string): Promise<void> {
        await this.authenticationPort.login(username, password);
    }
}