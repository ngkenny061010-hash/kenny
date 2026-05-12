import { BMICalculator } from "@/components/bmi-calculator"
import { BMIInfo } from "@/components/bmi-info"
import { Heart, Activity } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-card border-b border-border py-4 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto flex items-center justify-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
            <Activity className="w-5 h-5 text-primary-foreground" />
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-foreground">
            在线 BMI 计算器
          </h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 py-8 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Hero Section */}
          <div className="text-center space-y-2 mb-8">
            <h2 className="text-lg sm:text-xl font-medium text-foreground">
              快速计算您的身体质量指数
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              了解您的体重是否在健康范围内，获取专业的健康建议
            </p>
          </div>

          {/* Calculator Section */}
          <BMICalculator />

          {/* Info Section */}
          <BMIInfo />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-6 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-3">
          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <Heart className="w-4 h-4 text-primary" />
            <span className="text-sm">关注健康，从了解自己开始</span>
          </div>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} 在线 BMI 计算器 · 仅供参考，不构成医疗建议
          </p>
        </div>
      </footer>
    </div>
  )
}
