export default interface AuthenticationPort {
    login(username: string, password: string): Promise<void>;
}