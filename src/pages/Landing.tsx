import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  GitBranch,
  Target,
  ClipboardCheck,
  Database,
  Settings,
  ArrowRight,
  Zap,
  Shield,
  Users,
} from "lucide-react";

const features = [
  {
    icon: LayoutDashboard,
    title: "Dashboard Inteligente",
    description: "Métricas em tempo real com KPIs de evolução do time e agente de IA estratégico.",
  },
  {
    icon: GitBranch,
    title: "Organograma Dinâmico",
    description: "Estrutura hierárquica editável com drag-and-drop e visão financeira por setor.",
  },
  {
    icon: Target,
    title: "PDI por Trilhas",
    description: "5 trilhas de desenvolvimento com acompanhamento de progresso individual.",
  },
  {
    icon: ClipboardCheck,
    title: "Testes & Avaliações",
    description: "Perfil comportamental, C-level, Bússola e Percentil com insights de IA.",
  },
  {
    icon: Database,
    title: "Repositórios",
    description: "Pesquisas salariais e benefícios com extração inteligente de dados.",
  },
  {
    icon: Settings,
    title: "Customização",
    description: "Personalização completa de cores, fontes e identidade visual.",
  },
];

const stats = [
  { value: "5", label: "Trilhas de Desenvolvimento" },
  { value: "4", label: "Testes Integrados" },
  { value: "IA", label: "Agente Estratégico" },
  { value: "100%", label: "Personalizável" },
];

const Landing = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto flex items-center justify-between h-16 px-6">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <Zap className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-xl text-foreground">PDI Platform</span>
          </div>
          <Link to="/login">
            <Button variant="default" className="font-display font-semibold">
              Entrar
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block mb-4 px-4 py-1.5 rounded-full bg-primary/10 text-primary font-display font-semibold text-sm">
              Gestão de Pessoas Inteligente
            </span>
            <h1 className="font-display font-black text-4xl md:text-6xl lg:text-7xl leading-tight text-foreground mb-6">
              Transforme o{" "}
              <span className="text-primary">desenvolvimento</span>
              <br />
              do seu time
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              Plataforma completa para gestão de PDI, organograma dinâmico, avaliações
              comportamentais e insights estratégicos com inteligência artificial.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link to="/login">
                <Button size="lg" className="font-display font-bold text-base px-8 py-6">
                  Começar Agora
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-secondary">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="text-center"
              >
                <div className="font-display font-black text-3xl md:text-4xl text-primary mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-secondary-foreground/70 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-4">
              Tudo que você precisa em uma plataforma
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Módulos integrados para gestão completa de desenvolvimento de pessoas.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="group p-6 rounded-xl border border-border bg-card hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
              >
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-display font-bold text-lg text-card-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-secondary">
        <div className="container mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Shield className="h-8 w-8 text-primary" />
            <Users className="h-8 w-8 text-primary" />
          </div>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-secondary-foreground mb-4">
            Pronto para potencializar seu time?
          </h2>
          <p className="text-secondary-foreground/70 text-lg mb-8">
            Acesse a plataforma e comece a transformar o desenvolvimento da sua equipe.
          </p>
          <Link to="/login">
            <Button size="lg" className="font-display font-bold text-base px-10 py-6">
              Acessar Plataforma
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} PDI Platform. Todos os direitos reservados.
        </div>
      </footer>
    </div>
  );
};

export default Landing;
