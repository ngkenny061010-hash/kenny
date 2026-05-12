"use client"

import { useState, type ChangeEvent, type FormEvent } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Calculator, RotateCcw, Scale, Ruler, Heart, AlertCircle, CheckCircle2, TrendingUp, TrendingDown } from "lucide-react"

interface BMIResult {
  value: number
  category: "underweight" | "normal" | "overweight" | "obese"
  label: string
  advice: string
  color: string
  icon: typeof Heart
}

function calculateBMI(height: number, weight: number): BMIResult {
  const heightInMeters = height / 100
  const bmi = weight / (heightInMeters * heightInMeters)
  const roundedBMI = Math.round(bmi * 10) / 10

  if (bmi < 18.5) {
    return {
      value: roundedBMI,
      category: "underweight",
      label: "偏瘦",
      advice: "您的体重偏低，建议适当增加营养摄入，保持均衡饮食，多吃富含蛋白质的食物，如鸡蛋、牛奶、鱼肉等。适度运动有助于增强体质。",
      color: "text-sky-600 bg-sky-50 border-sky-200",
      icon: TrendingDown,
    }
  } else if (bmi < 24) {
    return {
      value: roundedBMI,
      category: "normal",
      label: "正常",
      advice: "恭喜！您的体重在健康范围内。请继续保持良好的生活习惯，规律作息，均衡饮食，每周进行适量运动。",
      color: "text-emerald-600 bg-emerald-50 border-emerald-200",
      icon: CheckCircle2,
    }
  } else if (bmi < 28) {
    return {
      value: roundedBMI,
      category: "overweight",
      label: "超重",
      advice: "您的体重略高于健康范围。建议控制饮食热量摄入，减少高糖高脂食物，增加蔬菜水果比例，每天进行30分钟以上的有氧运动。",
      color: "text-amber-600 bg-amber-50 border-amber-200",
      icon: TrendingUp,
    }
  } else {
    return {
      value: roundedBMI,
      category: "obese",
      label: "肥胖",
      advice: "您的体重超出健康范围，建议咨询医生或营养师制定科学的减重计划。注意控制饮食，规律运动，循序渐进地改善体重。",
      color: "text-rose-600 bg-rose-50 border-rose-200",
      icon: AlertCircle,
    }
  }
}

interface ValidationErrors {
  height?: string
  weight?: string
}

export function BMICalculator() {
  const [height, setHeight] = useState("")
  const [weight, setWeight] = useState("")
  const [result, setResult] = useState<BMIResult | null>(null)
  const [errors, setErrors] = useState<ValidationErrors>({})
  const [isCalculating, setIsCalculating] = useState(false)

  const validateInput = (value: string, field: "height" | "weight"): string | undefined => {
    if (!value.trim()) {
      return field === "height" ? "请输入身高" : "请输入体重"
    }

    const numValue = parseFloat(value)
    
    if (isNaN(numValue)) {
      return "请输入有效的数字"
    }

    if (numValue <= 0) {
      return "数值必须大于0"
    }

    if (field === "height") {
      if (numValue < 50 || numValue > 250) {
        return "身高范围应在50-250厘米之间"
      }
    }

    if (field === "weight") {
      if (numValue < 10 || numValue > 500) {
        return "体重范围应在10-500公斤之间"
      }
    }

    return undefined
  }

  const handleHeightChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setHeight(value)
    if (errors.height) {
      setErrors((prev) => ({ ...prev, height: undefined }))
    }
  }

  const handleWeightChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setWeight(value)
    if (errors.weight) {
      setErrors((prev) => ({ ...prev, weight: undefined }))
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    const heightError = validateInput(height, "height")
    const weightError = validateInput(weight, "weight")

    if (heightError || weightError) {
      setErrors({ height: heightError, weight: weightError })
      return
    }

    setIsCalculating(true)
    setErrors({})

    // Simulate calculation delay for better UX
    await new Promise((resolve) => setTimeout(resolve, 300))

    const bmiResult = calculateBMI(parseFloat(height), parseFloat(weight))
    setResult(bmiResult)
    setIsCalculating(false)
  }

  const handleReset = () => {
    setHeight("")
    setWeight("")
    setResult(null)
    setErrors({})
  }

  const ResultIcon = result?.icon || Heart

  return (
    <Card className="w-full max-w-md mx-auto shadow-lg border-0 bg-card">
      <CardHeader className="text-center pb-4">
        <div className="mx-auto w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-3">
          <Calculator className="w-7 h-7 text-primary" />
        </div>
        <CardTitle className="text-2xl font-bold text-foreground">BMI 计算器</CardTitle>
        <CardDescription className="text-muted-foreground">
          输入您的身高和体重，快速了解您的身体质量指数
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="height" className="flex items-center gap-2 text-foreground">
              <Ruler className="w-4 h-4 text-primary" />
              身高 (厘米)
            </Label>
            <Input
              id="height"
              type="text"
              inputMode="decimal"
              placeholder="例如：170"
              value={height}
              onChange={handleHeightChange}
              className={`h-12 text-lg ${errors.height ? "border-destructive focus-visible:ring-destructive" : ""}`}
            />
            {errors.height && (
              <p className="text-sm text-destructive flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.height}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="weight" className="flex items-center gap-2 text-foreground">
              <Scale className="w-4 h-4 text-primary" />
              体重 (公斤)
            </Label>
            <Input
              id="weight"
              type="text"
              inputMode="decimal"
              placeholder="例如：65"
              value={weight}
              onChange={handleWeightChange}
              className={`h-12 text-lg ${errors.weight ? "border-destructive focus-visible:ring-destructive" : ""}`}
            />
            {errors.weight && (
              <p className="text-sm text-destructive flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {errors.weight}
              </p>
            )}
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              type="submit"
              className="flex-1 h-12 text-base font-medium"
              disabled={isCalculating}
            >
              {isCalculating ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  计算中...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Calculator className="w-4 h-4" />
                  计算 BMI
                </span>
              )}
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-12 px-4"
              onClick={handleReset}
            >
              <RotateCcw className="w-4 h-4" />
              <span className="ml-2">重置</span>
            </Button>
          </div>
        </form>

        {result && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className={`rounded-xl border-2 p-5 ${result.color}`}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/80 flex items-center justify-center">
                    <ResultIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium opacity-80">您的 BMI 值</p>
                    <p className="text-3xl font-bold">{result.value}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="inline-block px-4 py-2 rounded-full bg-white/60 font-bold text-lg">
                    {result.label}
                  </span>
                </div>
              </div>

              <div className="bg-white/60 rounded-lg p-4">
                <div className="flex items-start gap-2">
                  <Heart className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <p className="text-sm leading-relaxed">{result.advice}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
