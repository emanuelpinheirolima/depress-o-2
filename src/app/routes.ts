import { createBrowserRouter } from "react-router";
import { Root } from "./Root";
import { LoginScreen } from "./screens/LoginScreen";
import { HomeScreen } from "./screens/HomeScreen";
import { CadastroScreen } from "./screens/CadastroScreen";
import { PerfilScreen } from "./screens/PerfilScreen";
import { ConfiguracoesScreen } from "./screens/ConfiguracoesScreen";
import { SobreScreen } from "./screens/SobreScreen";

export const router = createBrowserRouter([
  {
    Component: Root,
    children: [
      { index: true, Component: LoginScreen },
      { path: "cadastro", Component: CadastroScreen },
      { path: "home", Component: HomeScreen },
      { path: "perfil", Component: PerfilScreen },
      { path: "configuracoes", Component: ConfiguracoesScreen },
      { path: "sobre", Component: SobreScreen },
    ],
  },
]);
