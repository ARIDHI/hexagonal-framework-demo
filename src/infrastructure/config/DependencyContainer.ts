import LoginUseCase from '../../application/use-cases/LoginUseCase.js';
import SauceDemoAuthenticationAdapter from '../adapters/SauceDemoAuthenticationAdapter.js';

const authenticationAdapter = new SauceDemoAuthenticationAdapter();

const loginUseCase = new LoginUseCase(authenticationAdapter);

export default {
    loginUseCase
};