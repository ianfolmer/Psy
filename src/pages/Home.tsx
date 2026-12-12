import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';
import {
  Anchor,
  ArrowRight,
  BookOpen,
  Brain,
  CalendarCheck,
  Check,
  ClipboardList,
  Eye,
  Heart,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  Target,
  User,
  Users,
  Wind,
} from 'lucide-react';

export default function Home() {
  usePageMeta({
    title: 'Психолог Анна Смирнова — консультации онлайн и очно',
    description:
      'Практикующий психолог. Помогаю справляться с тревогой, выгоранием, сложными переменами и вопросами отношений. Конфиденциально, бережно, в вашем темпе.',
  });

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://cremi.site/storage/image-library/backgrounds/bg_moonlit-haze_atmosphere_ethereal_dark_light-text.jpeg)',
          }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-background/80" aria-hidden="true" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 py-24 md:py-36">
          <div className="max-w-2xl">
            <Badge variant="outline" className="mb-6 text-muted-foreground">
              Практикующий психолог · онлайн и очно
            </Badge>
            <h1 className="text-5xl md:text-6xl text-foreground mb-6">
              Бережно помогу вернуть ощущение опоры и спокойствия
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Работаю со взрослыми с тревогой, выгоранием, сложными переменами и
              вопросами отношений. Конфиденциально, без осуждения, в вашем темпе.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link to="/contact">
                  Записаться на консультацию
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#approach">Узнать о подходе</a>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" />
                Конфиденциально
              </span>
              <span className="inline-flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-primary" />
                Онлайн и очно
              </span>
              <span className="inline-flex items-center gap-2">
                <Heart className="h-4 w-4 text-primary" />
                18+
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-16 md:py-24 bg-background">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground mb-3">
                Обо мне
              </p>
              <h2 className="text-3xl md:text-4xl text-foreground mb-6">
                Психотерапия — это пространство, где вас слышат
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground mb-4">
                Меня зовут Анна, я практикующий психолог. В своей работе я
                придерживаюсь бережного, уважительного подхода: не даю готовых
                советов и оценок, а помогаю вам лучше понять себя и найти
                собственные решения.
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                Опираюсь на доказательные методы терапии и регулярно повышаю
                квалификацию. Для меня важно, чтобы вы чувствовали себя
                безопасно на каждом этапе нашей работы.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <ValueCard
                icon={<ShieldCheck className="h-6 w-6" />}
                title="Конфиденциальность"
                description="Всё, что происходит на сессиях, остаётся между нами."
              />
              <ValueCard
                icon={<Heart className="h-6 w-6" />}
                title="Безопасность"
                description="Бережный темп и принятие без осуждения."
              />
              <ValueCard
                icon={<BookOpen className="h-6 w-6" />}
                title="Научный подход"
                description="Опираюсь на проверенные методы терапии."
              />
              <ValueCard
                icon={<Eye className="h-6 w-6" />}
                title="Безоценочность"
                description="Я не осуждаю — я помогаю разобраться."
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-16 md:py-24 bg-secondary">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs uppercase tracking-wide text-muted-foreground mb-3">
              С чем я работаю
            </p>
            <h2 className="text-3xl md:text-4xl text-foreground mb-4">
              Направления работы
            </h2>
            <p className="text-lg text-muted-foreground">
              Каждый запрос уникален. Ниже — темы, с которыми ко мне чаще всего
              обращаются.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ServiceCard
              icon={<Wind className="h-6 w-6" />}
              title="Тревога и паника"
              description="Помогаю снизить тревожные состояния и вернуть чувство контроля."
            />
            <ServiceCard
              icon={<Brain className="h-6 w-6" />}
              title="Выгорание и стресс"
              description="Работа с усталостью, апатией и давлением на работе."
            />
            <ServiceCard
              icon={<Users className="h-6 w-6" />}
              title="Отношения и границы"
              description="Партнёрство, семья, умение говорить «нет» без чувства вины."
            />
            <ServiceCard
              icon={<User className="h-6 w-6" />}
              title="Самооценка и уверенность"
              description="Поддержка в построении устойчивого и доброго отношения к себе."
            />
            <ServiceCard
              icon={<RefreshCw className="h-6 w-6" />}
              title="Перемены и утраты"
              description="Сопровождение в кризисных и переходных периодах жизни."
            />
            <ServiceCard
              icon={<Target className="h-6 w-6" />}
              title="Прокрастинация и мотивация"
              description="Возвращение энергии, ясности и опоры в повседневных делах."
            />
          </div>
        </div>
      </section>

      {/* Approach */}
      <section id="approach" className="py-16 md:py-24 bg-background">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs uppercase tracking-wide text-muted-foreground mb-3">
              Как проходит работа
            </p>
            <h2 className="text-3xl md:text-4xl text-foreground mb-4">
              Понятный путь от заявки до результата
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StepCard
              step="01"
              icon={<MessageCircle className="h-6 w-6" />}
              title="Знакомство"
              description="15-минутная бесплатная встреча, чтобы познакомиться и понять запрос."
            />
            <StepCard
              step="02"
              icon={<ClipboardList className="h-6 w-6" />}
              title="Первая консультация"
              description="Проясняем ситуацию и формулируем цель нашей работы."
            />
            <StepCard
              step="03"
              icon={<CalendarCheck className="h-6 w-6" />}
              title="Регулярные встречи"
              description="Работаем в удобном формате — онлайн или очно, обычно раз в неделю."
            />
            <StepCard
              step="04"
              icon={<Anchor className="h-6 w-6" />}
              title="Закрепление результата"
              description="Подводим итоги и формируем опору для самостоятельной жизни."
            />
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-16 md:py-24 bg-secondary">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs uppercase tracking-wide text-muted-foreground mb-3">
              Стоимость
            </p>
            <h2 className="text-3xl md:text-4xl text-foreground mb-4">
              Формат и цены
            </h2>
            <p className="text-lg text-muted-foreground">
              Стоимость можно уточнить при записи. Возможна оплата онлайн.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <PricingCard
              name="Первичная консультация"
              price="4 500 ₽"
              unit="50 минут"
              features={['Знакомство и оценка запроса', 'План дальнейшей работы']}
            />
            <PricingCard
              name="Индивидуальная сессия"
              price="4 500 ₽"
              unit="50 минут"
              features={['Регулярная терапия', 'Онлайн или очно', 'Полная конфиденциальность']}
              highlighted
            />
            <PricingCard
              name="Пакет из 4 встреч"
              price="16 000 ₽"
              unit="4 × 50 минут"
              features={['Выгоднее, чем по отдельности', 'Гибкое расписание', 'Фиксированная частота встреч']}
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 md:py-24 bg-background">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-wide text-muted-foreground mb-3">
              Частые вопросы
            </p>
            <h2 className="text-3xl md:text-4xl text-foreground mb-4">
              Вопросы и ответы
            </h2>
          </div>
          <Accordion type="single" collapsible className="w-full">
            <FaqItem
              value="item-1"
              question="Как проходит первая встреча?"
              answer="Первая встреча — это знакомство. Мы обсуждаем, что вас привело, чего бы вы хотели достичь, и решаем, подходим ли мы друг другу для дальнейшей работы."
            />
            <FaqItem
              value="item-2"
              question="Сколько нужно консультаций?"
              answer="Всё индивидуально: кому-то достаточно нескольких встреч для прояснения ситуации, кому-то нужна более длительная работа. Ориентир и план мы обсуждаем вместе на первых сессиях."
            />
            <FaqItem
              value="item-3"
              question="Онлайн или очно?"
              answer="Я работаю в обоих форматах. Онлайн-консультации проходят по видеосвязи и по эффективности не уступают очным встречам."
            />
            <FaqItem
              value="item-4"
              question="Это конфиденциально?"
              answer="Да. Всё, что вы рассказываете, остаётся между нами и не передаётся третьим лицам. Исключения касаются только ситуаций, прямо предусмотренных этическим кодексом и законом."
            />
            <FaqItem
              value="item-5"
              question="Чем психолог отличается от психиатра?"
              answer="Психиатр — это врач, который ставит диагнозы и может назначать медикаменты. Психолог работает с переживаниями и поведением без медикаментозного лечения. При необходимости я помогу сориентироваться, к какому специалисту обратиться."
            />
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://cremi.site/storage/image-library/backgrounds/bg_candlelight-glow_atmosphere_warm_dark_light-text.jpeg)',
          }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-background/80" aria-hidden="true" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl text-foreground mb-4">
            Сделайте первый шаг к спокойствию
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Напишите мне, и мы договоримся о времени первой встречи. Всё, что вы
            расскажете, останется конфиденциальным.
          </p>
          <Button asChild size="lg">
            <Link to="/contact">
              Записаться на консультацию
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <p className="mt-6 text-sm text-muted-foreground">
            Отвечаю в течение 1–2 рабочих дней.
          </p>
        </div>
      </section>
    </div>
  );
}

function ValueCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <Card className="transition-shadow hover:shadow-md">
      <CardContent className="pt-6">
        <div className="mb-4 text-primary">{icon}</div>
        <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  );
}

function ServiceCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <Card className="transition-all hover:-translate-y-1 hover:shadow-md">
      <CardContent className="pt-6">
        <div className="mb-4 text-primary">{icon}</div>
        <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  );
}

function StepCard({
  step,
  icon,
  title,
  description,
}: {
  step: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <Card className="transition-shadow hover:shadow-md">
      <CardContent className="pt-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-primary">{icon}</span>
          <span className="text-xs font-semibold text-muted-foreground">{step}</span>
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  );
}

function PricingCard({
  name,
  price,
  unit,
  features,
  highlighted = false,
}: {
  name: string;
  price: string;
  unit: string;
  features: string[];
  highlighted?: boolean;
}) {
  return (
    <Card className={highlighted ? 'border-primary border-2 shadow-lg' : ''}>
      <CardHeader className="text-center">
        <CardTitle>{name}</CardTitle>
        <div className="text-4xl font-bold mt-4">{price}</div>
        <CardDescription className="mt-1">{unit}</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {features.map((feature, i) => (
            <li key={i} className="flex items-start gap-2">
              <Check className="h-5 w-5 text-emerald-500 dark:text-emerald-400 shrink-0 mt-0.5" />
              <span className="text-muted-foreground">{feature}</span>
            </li>
          ))}
        </ul>
        <Button asChild className="w-full mt-6" variant={highlighted ? 'default' : 'outline'}>
          <Link to="/contact">Записаться</Link>
        </Button>
      </CardContent>
    </Card>
  );
}

function FaqItem({
  value,
  question,
  answer,
}: {
  value: string;
  question: string;
  answer: string;
}) {
  return (
    <AccordionItem value={value}>
      <AccordionTrigger className="text-left text-base font-medium text-foreground">
        {question}
      </AccordionTrigger>
      <AccordionContent className="text-muted-foreground leading-relaxed">
        {answer}
      </AccordionContent>
    </AccordionItem>
  );
}
