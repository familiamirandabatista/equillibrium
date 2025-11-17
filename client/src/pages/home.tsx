import { motion, useScroll, useTransform } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useTheme } from "@/components/theme-provider";
import { 
  Film, 
  Users, 
  Shield, 
  Quote, 
  ChevronDown,
  Brain,
  AlertTriangle,
  TrendingUp,
  Moon,
  Sun
} from "lucide-react";

export default function Home() {
  const { theme, setTheme } = useTheme();
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const teamMembers = [
    { name: "Mauro", number: "27" },
    { name: "Marlon", number: "42" },
    { name: "Couto", number: "48" },
    { name: "Márcio", number: "49" },
    { name: "Wellington", number: "50" }
  ];

  const filmConcepts = [
    {
      id: "libria",
      title: "Libria",
      icon: Shield,
      description: "Uma sociedade distópica onde as emoções são consideradas a raiz de todos os conflitos humanos. O Estado controla absolutamente todos os aspectos da vida, eliminando qualquer manifestação de sentimento através da imposição do Prozium e da vigilância constante dos Clérigos."
    },
    {
      id: "prozium",
      title: "Prozium",
      icon: Brain,
      description: "Droga sintética de uso obrigatório que suprime todas as emoções humanas. Seus cidadãos são forçados a tomar doses regulares para manter um estado de neutralidade emocional absoluta. A recusa em tomar Prozium é considerada crime grave punível com morte."
    },
    {
      id: "repressao",
      title: "Repressão Emocional",
      icon: AlertTriangle,
      description: "O sistema impõe que qualquer manifestação de sentimento – alegria, tristeza, medo ou amor – seja eliminada. Contudo, o filme revela que essas emoções não desaparecem; elas apenas são mascaradas, criando um conflito interno permanente nos indivíduos."
    }
  ];

  const analysisSections = {
    repressao: {
      title: "A Repressão",
      content: (
        <div className="space-y-6">
          <p className="text-lg leading-relaxed" data-testid="text-repressao-intro">
            A sociedade retratada em Equilibrium se sustenta sobre a repressão total das emoções, 
            impondo aos cidadãos o uso constante do Prozium para impedir qualquer manifestação afetiva. 
            Entretanto, o próprio filme evidencia que os sentimentos não desaparecem: eles apenas são mascarados.
          </p>
          <Card className="p-6 bg-primary/5 border-primary/20" data-testid="card-quote-preston">
            <p className="italic text-muted-foreground" data-testid="text-quote-preston">
              "Um dos momentos mais marcantes é o desespero de John Preston ao ouvir música, quando percebe 
              que está sentindo algo que, para aquela sociedade, é absolutamente proibido."
            </p>
          </Card>
          <p className="text-lg leading-relaxed" data-testid="text-repressao-military">
            Essa mesma dinâmica aparece entre policiais militares, especialmente quando se espera deles a 
            demonstração constante de bravura e coragem — sentimentos que, inclusive, estão previstos 
            expressamente no Estatuto da PMBA como virtudes obrigatórias. Na prática, isso cria uma cultura 
            em que emoções como medo, vulnerabilidade ou tristeza são vistas como defeitos.
          </p>
          <div className="p-6 rounded-lg bg-accent/20 border border-accent/30" data-testid="card-quote-famous">
            <Quote className="w-8 h-8 mb-4 text-accent" />
            <p className="text-xl font-medium" data-testid="text-quote-famous">
              "Na hora do vamos ver ele se treme"
            </p>
            <p className="text-sm text-muted-foreground mt-2" data-testid="text-quote-caption">
              A forma contemporânea de condenar a emoção
            </p>
          </div>
        </div>
      )
    },
    incoerencias: {
      title: "As Incoerências do Sistema",
      content: (
        <div className="space-y-6">
          <p className="text-lg leading-relaxed" data-testid="text-incoerencias-intro">
            No filme, as incoerências do sistema revelam que todos continuam sentindo. O filho de Preston 
            diz "espero que não se importe", demonstrando expectativa — que nada mais é do que ansiedade. 
            Um simples elogio entre os agentes revela satisfação, outro sentimento que o Prozium deveria eliminar.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6" data-testid="card-emotion-expectativa">
              <h4 className="font-semibold mb-2 flex items-center gap-2" data-testid="heading-emotion-expectativa">
                <Badge variant="secondary" data-testid="badge-expectativa">Expectativa</Badge>
              </h4>
              <p className="text-sm text-muted-foreground" data-testid="text-emotion-expectativa">
                Demonstrada através de comentários aparentemente neutros que revelam ansiedade
              </p>
            </Card>
            <Card className="p-6" data-testid="card-emotion-satisfacao">
              <h4 className="font-semibold mb-2 flex items-center gap-2" data-testid="heading-emotion-satisfacao">
                <Badge variant="secondary" data-testid="badge-satisfacao">Satisfação</Badge>
              </h4>
              <p className="text-sm text-muted-foreground" data-testid="text-emotion-satisfacao">
                Expressa em elogios e reconhecimentos entre colegas
              </p>
            </Card>
            <Card className="p-6" data-testid="card-emotion-inveja">
              <h4 className="font-semibold mb-2 flex items-center gap-2" data-testid="heading-emotion-inveja">
                <Badge variant="secondary" data-testid="badge-inveja">Inveja & Ambição</Badge>
              </h4>
              <p className="text-sm text-muted-foreground" data-testid="text-emotion-inveja">
                Brandt revela ao afirmar que pretende fazer sua carreira "decolar"
              </p>
            </Card>
          </div>
          <p className="text-lg leading-relaxed" data-testid="text-incoerencias-conclusion">
            Ou seja: os cidadãos de Libria não são seres livres de emoção; são indivíduos que reprimem 
            emoções para se encaixar, vivendo em permanente conflito interno, sustentando uma fachada de 
            neutralidade que desaba nos detalhes.
          </p>
        </div>
      )
    },
    ciclo: {
      title: "O Ciclo da Pressão Emocional",
      content: (
        <div className="space-y-6">
          <p className="text-lg leading-relaxed" data-testid="text-ciclo-intro">
            Como o filme demonstra, toda emoção reprimida cria pressão. Quanto mais se tenta sufocá-la, 
            mais intensa se torna. Quando essa energia emocional não pode fluir, ela se acumula e explode 
            em agressividade, impulsividade, adoecimento psicológico ou comportamentos compensatórios.
          </p>
          <Card className="p-8 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20" data-testid="card-ciclo-insensatez">
            <div className="flex items-start gap-6">
              <TrendingUp className="w-12 h-12 text-primary flex-shrink-0" />
              <div>
                <h4 className="text-xl font-semibold mb-3" data-testid="heading-ciclo">Ciclo de Insensatez</h4>
                <p className="text-muted-foreground leading-relaxed" data-testid="text-ciclo-body">
                  Exatamente como ocorre com policiais que, ao tentar demonstrar bravura o tempo inteiro, 
                  acabam agindo de forma desproporcional ou entrando em colapso emocional. Equilibrium revela 
                  que não se trata de eliminar sentimentos, mas de esconder aquilo que é natural, criando um 
                  ciclo de insensatez que inevitavelmente se quebra.
                </p>
              </div>
            </div>
          </Card>
          <p className="text-lg leading-relaxed" data-testid="text-ciclo-conclusion">
            Assim como Preston, que desmorona ao entrar em contato com suas emoções verdadeiras, o policial 
            que reprime o medo, a tristeza ou a vulnerabilidade deixa de ser ele mesmo para tentar se adaptar 
            a uma realidade imposta. É um esforço que nunca se sustenta totalmente — porque sentir é inerente 
            ao ser humano.
          </p>
        </div>
      )
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Theme Toggle */}
      <div className="fixed top-6 right-6 z-50">
        <Button
          variant="outline"
          size="icon"
          onClick={toggleTheme}
          data-testid="button-theme-toggle"
          className="rounded-full"
        >
          {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </Button>
      </div>

      {/* Hero Section */}
      <motion.section
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="min-h-screen flex flex-col items-center justify-center relative px-6 py-20"
        data-testid="section-hero"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5 opacity-50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-5xl mx-auto relative z-10"
        >
          <Badge 
            variant="secondary" 
            className="mb-6 text-xs uppercase tracking-wider"
            data-testid="badge-subject"
          >
            Relações Interpessoais
          </Badge>
          
          <h1 
            className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-foreground to-accent bg-clip-text text-transparent"
            data-testid="heading-title"
          >
            EQUILIBRIUM
          </h1>
          
          <div className="flex items-center justify-center gap-4 mb-8">
            <Separator className="w-20" />
            <h2 
              className="text-2xl md:text-3xl font-light text-muted-foreground"
              data-testid="heading-subtitle"
            >
              Emoção e Repressão
            </h2>
            <Separator className="w-20" />
          </div>

          <div className="space-y-4 text-sm uppercase tracking-wide text-muted-foreground font-mono">
            <p data-testid="text-institution">2ª CIA | TURMA BRAVO | CFSD 2025 | 9º BEIC</p>
            <p className="text-xs" data-testid="text-instructor">Major PM Antonio Cosme</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10"
          data-testid="icon-scroll-indicator"
        >
          <ChevronDown className="w-8 h-8 text-muted-foreground animate-bounce" data-testid="icon-chevron-down" />
        </motion.div>
      </motion.section>

      {/* Team Section */}
      <section className="py-24 px-6" data-testid="section-team">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          <div className="flex items-center gap-4 mb-12">
            <Users className="w-8 h-8 text-primary" />
            <h2 className="text-3xl font-bold" data-testid="heading-team">Equipe</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card 
                  className="p-6 hover-elevate active-elevate-2 transition-all duration-300 cursor-pointer"
                  data-testid={`card-team-${member.number}`}
                >
                  <div className="flex flex-col items-center text-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Shield className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold" data-testid={`text-member-name-${member.number}`}>
                        Al SD PM {member.name}
                      </p>
                      <p className="text-sm font-mono text-muted-foreground" data-testid={`text-member-number-${member.number}`}>
                        {member.number}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <Separator className="max-w-6xl mx-auto" />

      {/* Film Concepts Section */}
      <section className="py-24 px-6" data-testid="section-concepts">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <div className="flex items-center gap-4 mb-12">
            <Film className="w-8 h-8 text-primary" />
            <h2 className="text-3xl font-bold" data-testid="heading-concepts">Conceitos do Filme</h2>
          </div>

          <Accordion type="single" collapsible className="grid md:grid-cols-3 gap-6">
            {filmConcepts.map((concept, index) => {
              const Icon = concept.icon;

              return (
                <motion.div
                  key={concept.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                >
                  <AccordionItem 
                    value={concept.id} 
                    className="border rounded-lg"
                    data-testid={`accordion-concept-${concept.id}`}
                  >
                    <Card className="border-0">
                      <AccordionTrigger 
                        className="p-6 hover:no-underline [&[data-state=open]>div>svg]:rotate-180"
                        data-testid={`trigger-concept-${concept.id}`}
                      >
                        <div className="flex items-start gap-4 text-left w-full">
                          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <Icon className="w-6 h-6 text-primary" />
                          </div>
                          <h3 className="text-xl font-semibold" data-testid={`heading-concept-${concept.id}`}>
                            {concept.title}
                          </h3>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent 
                        className="px-6 pb-6"
                        data-testid={`content-concept-${concept.id}`}
                      >
                        <p className="text-muted-foreground leading-relaxed" data-testid={`text-concept-${concept.id}`}>
                          {concept.description}
                        </p>
                      </AccordionContent>
                    </Card>
                  </AccordionItem>
                </motion.div>
              );
            })}
          </Accordion>
        </motion.div>
      </section>

      <Separator className="max-w-6xl mx-auto" />

      {/* Comparison Section */}
      <section className="py-24 px-6 bg-muted/30" data-testid="section-comparison">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <h2 className="text-3xl font-bold mb-12 text-center" data-testid="heading-comparison">
            Paralelos entre Libria e a Cultura Policial Militar
          </h2>

          <div className="grid lg:grid-cols-2 gap-8">
            <Card className="p-8" data-testid="card-comparison-libria">
              <h3 className="text-2xl font-semibold mb-6 flex items-center gap-3" data-testid="heading-libria">
                <Film className="w-6 h-6 text-primary" />
                Sociedade de Libria
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <p className="text-muted-foreground" data-testid="text-libria-point-1">
                    Repressão obrigatória de emoções através do Prozium
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <p className="text-muted-foreground" data-testid="text-libria-point-2">
                    Medo de demonstrar sentimentos considerados "proibidos"
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <p className="text-muted-foreground" data-testid="text-libria-point-3">
                    Punição severa para "infratores dos sentidos"
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <p className="text-muted-foreground" data-testid="text-libria-point-4">
                    Fachada de neutralidade emocional absoluta
                  </p>
                </li>
              </ul>
            </Card>

            <Card className="p-8" data-testid="card-comparison-military">
              <h3 className="text-2xl font-semibold mb-6 flex items-center gap-3" data-testid="heading-military">
                <Shield className="w-6 h-6 text-accent" />
                Cultura Policial Militar
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                  <p className="text-muted-foreground" data-testid="text-military-point-1">
                    Expectativa de demonstração constante de bravura e coragem
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                  <p className="text-muted-foreground" data-testid="text-military-point-2">
                    Medo de ser rotulado como fraco ou vulnerável
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                  <p className="text-muted-foreground" data-testid="text-military-point-3">
                    Ridicularização de quem demonstra medo ou tristeza
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                  <p className="text-muted-foreground" data-testid="text-military-point-4">
                    Pressão para manter aparência de invulnerabilidade
                  </p>
                </li>
              </ul>
            </Card>
          </div>
        </motion.div>
      </section>

      {/* Analysis Navigation Section */}
      <section className="py-24 px-6" data-testid="section-analysis">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <h2 className="text-3xl font-bold mb-12 text-center" data-testid="heading-analysis">
            Análise Aprofundada
          </h2>

          <Tabs defaultValue="repressao" className="w-full">
            <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 gap-4 h-auto bg-transparent mb-8">
              {Object.entries(analysisSections).map(([key, section]) => (
                <TabsTrigger
                  key={key}
                  value={key}
                  data-testid={`tab-analysis-${key}`}
                  className="h-auto py-4 px-6 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  <span className="font-semibold text-base">{section.title}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {Object.entries(analysisSections).map(([key, section]) => (
              <TabsContent
                key={key}
                value={key}
                data-testid={`content-analysis-${key}`}
                className="mt-0"
              >
                <Card className="p-8 md:p-12">
                  {section.content}
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </motion.div>
      </section>

      <Separator className="max-w-6xl mx-auto" />

      {/* Conclusion Section */}
      <section className="py-24 px-6" data-testid="section-conclusion">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-3xl font-bold mb-8" data-testid="heading-conclusion">Conclusão</h2>
          
          <Card className="p-12 bg-gradient-to-br from-primary/10 via-background to-accent/10 border-primary/20" data-testid="card-conclusion">
            <Quote className="w-12 h-12 mx-auto mb-6 text-primary" data-testid="icon-quote" />
            
            <p className="text-2xl font-light mb-8 leading-relaxed" data-testid="text-conclusion-main">
              A verdadeira solução não é a supressão, mas o <span className="font-semibold text-primary">equilíbrio</span>
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed mb-8" data-testid="text-conclusion-body">
              A obra mostra, de forma clara, que a emoção reprimida não desaparece; ela se transforma 
              em tensão acumulada e gera problemas graves. Permitir que a emoção exista, reconhecê-la 
              e direcioná-la de forma consciente é o caminho para o verdadeiro equilíbrio.
            </p>

            <Separator className="my-6" />
            
            <p className="text-sm text-muted-foreground italic" data-testid="text-conclusion-closing">
              Essa é a lição que conecta Libria com o mundo real e que torna o filme especialmente 
              relevante para a atividade policial militar.
            </p>
          </Card>

          <div className="mt-16 text-xs text-muted-foreground uppercase tracking-wide space-y-2">
            <p data-testid="text-footer-institution">2ª Companhia | Turma Bravo | CFSD 2025 | 9º BEIC</p>
            <p data-testid="text-footer-instructor">Relações Interpessoais - Major PM Antonio Cosme</p>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
