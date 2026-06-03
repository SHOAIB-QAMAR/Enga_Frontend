import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Link } from "@tanstack/react-router"
import { ChevronDown, Eye, EyeOff, Loader2, LogIn } from "lucide-react"
import { useState } from "react"

import { ACCOUNT_TYPES, loginSchema, type LoginFormValues } from "@/lib/schemas/auth.schema"
import { useLogin } from "@/hooks/auth/useLogin"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

export function LoginForm() {
    const [showPassword, setShowPassword] = useState(false)
    const login = useLogin()

    const searchParams = new URLSearchParams(typeof window !== "undefined" ? window.location.search : "")
    const rawRole = searchParams.get("role") || searchParams.get("accountType")
    const initialRole = (rawRole?.toUpperCase() === "SELLER" ? "SELLER" : "BUYER") as LoginFormValues["role"]

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: { role: initialRole, email: "", password: "" },
    })

    const onSubmit = (values: LoginFormValues) => {
        login.mutate(values)
    }

    return (
        <div className="flex min-h-svh items-center justify-center p-4">
            <Card className="w-full max-w-sm">
                <CardHeader>
                    <CardTitle className="text-xl">Welcome back</CardTitle>
                    <CardDescription>Enter your credentials to sign in to your account</CardDescription>
                </CardHeader>

                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                    <CardContent className="flex flex-col gap-4">
                        {/* Server-level error */}
                        {login.isError && (
                            <p
                                id="login-error"
                                role="alert"
                                className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive"
                            >
                                {login.error.message}
                            </p>
                        )}

                        {/* Role */}
                        <div className="flex flex-col gap-1.5">
                            <Label htmlFor="login-role">Role</Label>
                            <div className="relative">
                                <select
                                    id="login-role"
                                    aria-invalid={!!errors.role}
                                    className="h-8 w-full appearance-none rounded-lg border border-input bg-transparent px-2.5 py-1 pr-8 text-sm text-foreground transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:bg-input/30"
                                    {...register("role")}
                                >
                                    {ACCOUNT_TYPES.map((type) => (
                                        <option key={type.value} value={type.value}>
                                            {type.label}
                                        </option>
                                    ))}
                                </select>
                                <ChevronDown className="pointer-events-none absolute inset-y-0 right-2.5 my-auto size-4 text-muted-foreground" />
                            </div>
                            {errors.role && (
                                <p className="text-xs text-destructive">{errors.role.message}</p>
                            )}
                        </div>

                        {/* Email */}
                        <div className="flex flex-col gap-1.5">
                            <Label htmlFor="login-email">Email</Label>
                            <Input
                                id="login-email"
                                type="email"
                                placeholder="you@example.com"
                                autoComplete="email"
                                aria-invalid={!!errors.email}
                                {...register("email")}
                            />
                            {errors.email && (
                                <p className="text-xs text-destructive">{errors.email.message}</p>
                            )}
                        </div>

                        {/* Password */}
                        <div className="flex flex-col gap-1.5">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="login-password">Password</Label>
                                <Link
                                    to="/"
                                    className="text-xs text-muted-foreground underline-offset-4 hover:underline"
                                >
                                    Forgot password?
                                </Link>
                            </div>
                            <div className="relative">
                                <Input
                                    id="login-password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="••••••••"
                                    autoComplete="current-password"
                                    aria-invalid={!!errors.password}
                                    className="pr-9"
                                    {...register("password")}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((v) => !v)}
                                    className="absolute inset-y-0 right-2.5 flex items-center text-muted-foreground hover:text-foreground"
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                >
                                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                                </button>
                            </div>
                            {errors.password && (
                                <p className="text-xs text-destructive">{errors.password.message}</p>
                            )}
                        </div>
                    </CardContent>

                    <CardFooter className="flex flex-col gap-3 mt-4">
                        <Button
                            id="login-submit"
                            type="submit"
                            size="lg"
                            className="w-full"
                            disabled={login.isPending}
                        >
                            {login.isPending ? (
                                <Loader2 className="animate-spin" />
                            ) : (
                                <LogIn />
                            )}
                            {login.isPending ? "Signing in…" : "Sign in"}
                        </Button>

                        <p className="text-center text-sm text-muted-foreground">
                            Don&apos;t have an account?{" "}
                            <Link
                                to="/signup"
                                className="font-medium text-foreground underline-offset-4 hover:underline"
                            >
                                Create one
                            </Link>
                        </p>
                    </CardFooter>
                </form>
            </Card>
        </div>
    )
}
