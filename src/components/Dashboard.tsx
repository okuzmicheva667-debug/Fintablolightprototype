import { KPICard } from "./KPI_Card";
import { AIHint } from "./AI_Hint";
import { TrendingUp, TrendingDown, DollarSign, Wallet } from "lucide-react";

export function Dashboard() {
  return (
    <div className="max-w-[1200px] mx-auto px-6 py-8 space-y-8">
      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Выручка"
          value="₽ 2,450,000"
          icon={TrendingUp}
          color="success"
          trend={{ value: "+12.5%", isPositive: true }}
        />
        <KPICard
          title="Расходы"
          value="₽ 1,230,000"
          icon={TrendingDown}
          color="destructive"
          trend={{ value: "+5.2%", isPositive: false }}
        />
        <KPICard
          title="Итог"
          value="₽ 1,220,000"
          icon={DollarSign}
          color="primary"
          trend={{ value: "+18.3%", isPositive: true }}
        />
        <KPICard
          title="Касса"
          value="₽ 850,000"
          icon={Wallet}
          color="warning"
        />
      </div>

      {/* This Week Section */}
      <div className="bg-card rounded-2xl p-6 shadow-lg border border-border">
        <h2 className="text-xl font-semibold mb-6">Эта неделя</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <p className="text-muted-foreground text-sm">К оплате</p>
            <p className="text-2xl font-semibold text-warning">₽ 340,000</p>
            <p className="text-xs text-muted-foreground">5 счетов</p>
          </div>
          <div className="space-y-2">
            <p className="text-muted-foreground text-sm">В кассе</p>
            <p className="text-2xl font-semibold text-success">₽ 850,000</p>
            <p className="text-xs text-muted-foreground">3 счета</p>
          </div>
          <div className="space-y-2">
            <p className="text-muted-foreground text-sm">Дельта</p>
            <p className="text-2xl font-semibold text-primary">+₽ 510,000</p>
            <p className="text-xs text-muted-foreground">vs прошлая неделя</p>
          </div>
        </div>
      </div>

      {/* AI Hints Section */}
      <div>
        <h2 className="text-xl font-semibold mb-4">AI-подсказки</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <AIHint
            type="warning"
            title="Крупный платёж приближается"
            description="Через 3 дня оплата аренды офиса — 180,000 ₽. Убедитесь в наличии средств."
          />
          <AIHint
            type="success"
            title="Хороший месяц!"
            description="Ваш доход вырос на 12% по сравнению с прошлым месяцем. Продолжайте в том же духе."
          />
          <AIHint
            type="info"
            title="Оптимизация расходов"
            description="Расходы на маркетинг выросли на 25%. Рекомендуем проанализировать эффективность."
          />
        </div>
      </div>
    </div>
  );
}
