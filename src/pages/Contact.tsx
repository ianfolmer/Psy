import { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Clock, ShieldCheck, Video } from 'lucide-react';
import { toast } from 'sonner';
import { usePageMeta } from '../hooks/usePageMeta';
import { useSupabaseTable } from '../hooks/useSupabaseTable';
import { submitOrSimulate } from '../lib/submit';

export default function Contact() {
  usePageMeta({
    title: 'Запись на консультацию — Анна Смирнова',
    description:
      'Запишитесь на консультацию к психологу. Оставьте заявку — отвечу в течение 1–2 рабочих дней. Конфиденциально, онлайн и очно.',
  });

  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const messages = useSupabaseTable('contact_messages', { enabled: false });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const res = await submitOrSimulate(() => messages.add(form), { simulateMs: 800 });
    setSubmitting(false);
    if (!res.ok) {
      toast.error('Не удалось отправить сообщение. Пожалуйста, попробуйте ещё раз.');
      return;
    }
    setForm({ name: '', email: '', message: '' });
    toast.success('Спасибо! Я получила ваше сообщение и скоро отвечу.');
  };

  return (
    <div className="py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            Запись на консультацию
          </h1>
          <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
            Оставьте заявку, и я свяжусь с вами, чтобы договориться о времени
            первой встречи.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="space-y-6">
            <div className="flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-primary mt-0.5" />
              <div>
                <p className="font-medium text-foreground">Конфиденциально</p>
                <p className="text-sm text-muted-foreground">
                  Ваше сообщение вижу только я.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 text-primary mt-0.5" />
              <div>
                <p className="font-medium text-foreground">Время ответа</p>
                <p className="text-sm text-muted-foreground">
                  Обычно отвечаю в течение 1–2 рабочих дней.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Video className="h-5 w-5 text-primary mt-0.5" />
              <div>
                <p className="font-medium text-foreground">Формат</p>
                <p className="text-sm text-muted-foreground">
                  Онлайн или очно — как вам удобнее.
                </p>
              </div>
            </div>
          </div>

          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Оставить заявку</CardTitle>
              <CardDescription>
                Поля, отмеченные звёздочкой, обязательны для заполнения.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Имя</Label>
                  <Input
                    id="name"
                    required
                    placeholder="Как к вам обращаться"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Электронная почта</Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    placeholder="Ваш email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Сообщение</Label>
                  <Textarea
                    id="message"
                    required
                    rows={5}
                    placeholder="Коротко опишите, с чем хотите поработать"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>
                <Button type="submit" className="w-full" disabled={submitting}>
                  {submitting ? 'Отправка...' : 'Отправить заявку'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
