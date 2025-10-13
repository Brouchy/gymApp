import { Footer } from "./src/components/footer/Footer";
import { Header } from "./src/components/header/Header";
import { Main } from "./src/components/main/Main";
import { Router } from "./src/router/Router";


export const App = async (divRoot) => {
    divRoot.append(Header());
    divRoot.append(Main());

    Router();
    window.addEventListener('hashchange',Router);

    // divRoot.append(Footer());

}