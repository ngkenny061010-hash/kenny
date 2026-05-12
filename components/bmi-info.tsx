import { Card, CardContent } from "@/components/ui/card"
import { Info, BookOpen } from "lucide-react"

export function BMIInfo() {
  const categories = [
    { range: "< 18.5", label: "偏瘦", color: "bg-sky-100 text-sky-700 border-sky-200" },
    { range: "18.5 - 23.9", label: "正常", color: "bg-emerald-100 text-emerald-700 border-emerald-200" },
    { range: "24 - 27.9", label: "超重", color: "bg-amber-100 text-amber-700 border-amber-200" },
    { range: "≥ 28", label: "肥胖", color: "bg-rose-100 text-rose-700 border-rose-200" },
  ]

  return (
    <Card className="w-full max-w-md mx-auto shadow-md border-0 bg-card">
      <CardContent className="p-6 space-y-5">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Info className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-1">什么是 BMI？</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              BMI（身体质量指数）是国际上常用的衡量人体胖瘦程度的标准。
              计算公式为：<span className="font-medium text-foreground">BMI = 体重(kg) ÷ 身高(m)²</span>
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
            <BookOpen className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-foreground mb-3">BMI 分类标准（中国标准）</h3>
            <div className="grid grid-cols-2 gap-2">
              {categories.map((cat) => (
                <div
                  key={cat.label}
                  className={`rounded-lg border px-3 py-2 text-center ${cat.color}`}
                >
                  <p className="text-xs font-medium opacity-80">{cat.range}</p>
                  <p className="font-semibold">{cat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="text-xs text-muted-foreground text-center pt-2">
          * BMI 仅供参考，不适用于运动员、孕妇、老年人等特殊人群
        </p>
      </CardContent>
    </Card>
  )
}
