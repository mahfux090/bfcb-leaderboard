import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"
import Link from "next/link"

export default function SignUpSuccessPage() {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10 bg-background">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-6">
          <Card className="bg-card border-border">
            <CardHeader className="text-center">
              <div className="flex items-center justify-center mb-2">
                <CheckCircle className="h-8 w-8 text-green-500" />
              </div>
              <CardTitle className="text-2xl text-card-foreground">Account Created!</CardTitle>
              <CardDescription>Please check your email to verify your account</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-sm text-muted-foreground mb-4">
                We've sent you a verification email. Please click the link in the email to activate your admin account.
              </p>
              <Link
                href="/auth/login"
                className="text-sm underline underline-offset-4 text-secondary hover:text-secondary/80"
              >
                Back to Login
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
