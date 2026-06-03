import { useMutation } from "@tanstack/react-query"
import { useNavigate } from "@tanstack/react-router"
import { signupUser } from "@/lib/api/signup.api"
import type { SignupFormValues } from "@/lib/schemas/auth.schema"

export function useSignup() {
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (values: SignupFormValues) => signupUser(values),
    onSuccess: (data) => {
      // TODO: persist tokens / update auth store (e.g. zustand)
      console.log("Signup successful", data)
      navigate({ to: "/" })
    },
    onError: (error: Error) => {
      console.error("Signup failed:", error.message)
    },
  })
}
