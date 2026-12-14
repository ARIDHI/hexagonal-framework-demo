import { $, expect } from '@wdio/globals';
import DependencyContainer from '../src/infrastructure/config/DependencyContainer.js';

describe('Hexagonal Architecture - Authentication', () => {

    it('should login successfully', async () => {

        await DependencyContainer.loginUseCase.execute(
            'standard_user',
            'secret_sauce'
        );

        await expect($('.title')).toHaveText('Products');
    });

});