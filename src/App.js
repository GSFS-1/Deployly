import { motion } from "framer-motion";
import { Code2, GitBranch, Rocket, Lock } from "lucide-react";
import "./App.css";
import logo from "../src/img/Logo.jpg"; // use o nome do seu arquivo real

function App() {
  return (
    <div className="container">
      <motion.header
        className="header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <img src={logo} alt="Logo" className="logo" />
        <h1 className="title">Deploy Automático</h1>
        <p className="subtitle">
          Automatize o build e o deploy de aplicações React com GitHub Actions e Vercel — direto do VS Code.
        </p>
      </motion.header>

      <motion.section
        className="features"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        <div className="card">
          <GitBranch className="icon" />
          <h2>Integração GitHub</h2>
          <p>Conecte seu repositório e automatize cada push com pipelines CI/CD.</p>
        </div>

        <div className="card">
          <Rocket className="icon" />
          <h2>Deploy com 1 Clique</h2>
          <p>Envie seu projeto para a Vercel em segundos — sem usar o terminal.</p>
        </div>

        <div className="card">
          <Code2 className="icon" />
          <h2>Logs em Tempo Real</h2>
          <p>Acompanhe o progresso das builds diretamente no painel da extensão.</p>
        </div>

        <div className="card">
          <Lock className="icon" />
          <h2>Tokens Seguros</h2>
          <p>Armazene autenticações usando o VS Code Secret Storage, sem expor dados.</p>
        </div>
      </motion.section>

      <motion.footer
        className="footer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        <button
          className="button"
          onClick={() => window.open("https://marketplace.visualstudio.com/", "_blank")}
        >
          Ver no Marketplace
        </button>
      </motion.footer>
    </div>
  );
}

export default App;

