"use client"

import { useState } from "react"
import Link from "next/link"
import {
	Mail,
	Lock,
	Eye,
	EyeOff,
	Check,
} from "lucide-react"
import Image from "next/image"
import { Heading, Paragraph, Subheading } from "@/core/design-system/Text"

type FormErrors = {
	email?: string
	password?: string
}

export default function LoginPage() {
	const [showPassword, setShowPassword] = useState(false)
	const [rememberMe, setRememberMe] = useState(false)
	const [errors, setErrors] = useState<FormErrors>({})

	const validateForm = (email: string, password: string) => {
		const newErrors: FormErrors = {}

		if (!email.trim()) {
			newErrors.email = "The email is required"
		} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			newErrors.email = "Enter a valid email address"
		}

		if (!password.trim()) {
			newErrors.password = "The password is required"
		} else if (password.length < 6) {
			newErrors.password = "The password must be at least 6 characters long"
		}

		setErrors(newErrors)
		return Object.keys(newErrors).length === 0
	}

	const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault()

		const formData = new FormData(event.currentTarget)

		const email = formData.get("email") as string
		const password = formData.get("password") as string

		const isValid = validateForm(email, password)

		if (!isValid) return
	}

	return (
		<main className="min-h-screen md:py-20">
			<div className="grid min-h-screen grid-cols-1 lg:grid-cols-[46%_54%]">
				<section className="flex items-center justify-center px-6 py-10 sm:px-10 lg:px-20">
					<div className="w-full max-w-[430px]">
						<div className="mb-14">
							<Heading className="text-4xl font-bold tracking-tight text-white">
								Sign in
							</Heading>
						</div>

						<form onSubmit={handleSubmit} className="space-y-6">
							{/* Email */}
							<div className="space-y-2">
								<label
									htmlFor="email"
									className="block text-sm font-semibold text-white font-display"
								>
									Email Address
								</label>

								<div className="relative">
									<Mail className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#555]" />

									<input
										id="email"
										name="email"
										type="email"
										placeholder="Johndoe@gmail.com"
										autoComplete="email"
										className={`h-14 w-full rounded-xl border bg-white pl-14 pr-5 text-sm text-[#161616] outline-none transition placeholder:text-[#9a9a9a] focus:border-[#161616] focus:ring-4 focus:ring-black/5 ${errors.email ? "border-red-500" : "border-transparent"
											}`}
									/>
								</div>

								{errors.email && (
									<p className="text-sm font-medium text-red-500">
										{errors.email}
									</p>
								)}
							</div>

							{/* Password */}
							<div className="space-y-2">
								<label
									htmlFor="password"
									className="block text-sm font-semibold text-white font-display"
								>
									Password
								</label>

								<div className="relative">
									<Lock className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#555]" />

									<input
										id="password"
										name="password"
										type={showPassword ? "text" : "password"}
										placeholder="••••••••"
										autoComplete="current-password"
										className={`h-14 w-full rounded-xl border bg-white pl-14 pr-14 text-sm text-[#161616] outline-none transition placeholder:text-[#9a9a9a] focus:border-[#161616] focus:ring-4 focus:ring-black/5 ${errors.password ? "border-red-500" : "border-transparent"
											}`}
									/>

									<button
										type="button"
										onClick={() => setShowPassword((prev) => !prev)}
										className="absolute right-5 top-1/2 -translate-y-1/2 text-[#555] transition hover:text-[#161616]"
										aria-label={
											showPassword ? "Hide password" : "Show password"
										}
									>
										{showPassword ? (
											<EyeOff className="h-5 w-5" />
										) : (
											<Eye className="h-5 w-5" />
										)}
									</button>
								</div>

								{errors.password && (
									<p className="text-sm font-medium text-red-500">
										{errors.password}
									</p>
								)}
							</div>

							{/* Remember */}
							<div className="flex items-center gap-3">
								<button
									type="button"
									onClick={() => setRememberMe((prev) => !prev)}
									className="flex h-5 w-5 items-center justify-center border border-white rounded-md bg-white"
									aria-pressed={rememberMe}
								>
									{rememberMe && <Check className="h-4 w-4 text-black" />}
								</button>

								<span className="text-sm font-semibold text-white font-display">
									Remember me
								</span>
							</div>

							<button
								type="submit"
								className="h-14 w-full rounded-xl bg-[#161616] text-base font-semibold font-display text-white transition hover:bg-[#2a2a2a] focus:outline-none focus:ring-4 focus:ring-black/10"
							>
								Sign in
							</button>
						</form>

						<div className="mt-6 space-y-1">
							<Link
								href="#"
								className="block text-sm font-medium text-white font-display hover:underline"
							>
								Forgot Password?
							</Link>
						</div>
					</div>
				</section>

				{/* RIGHT */}
				<section className="relative hidden overflow-hidden rounded-l-[2rem] bg-black lg:block">
					{/* Huge logo */}
					<div className="absolute left-[16%] top-[4%] opacity-25">
						<div className="relative h-[420px] w-[480px]">
							<Image
								src="/svg/BWL.svg"
								alt="Arcana Logo"
								fill
								className="object-contain"
								loading="eager"
							/>
						</div>
					</div>
					<div className="relative z-10 flex min-h-screen items-center justify-center px-16">
						<div className="w-full max-w-[700px]">

							<Subheading className="max-w-[520px] text-4xl font-bold tracking-tight text-white">
								Welcome back!
							</Subheading>

							<p className="mt-4 max-w-[620px] text-sm leading-6 text-white/70">
								Sign in to your account to continue accessing our services and manage your projects. We&apos;re excited to have you back and look forward to helping you achieve your goals with our platform.
							</p>

							<p className="mt-6 text-lg text-white/80 font-display">
								Don&apos;t have an account?{" "}
								<Link
									href="/contact"
									className="font-semibold text-white hover:underline"
								>
									Contact us
								</Link>
								.
							</p>

							{/* GET YOUR RIGHT JOB CARD */}
							<div className="relative mt-20 w-[650px]">
								<div
									className="relative min-h-[300px] bg-white/10 backdrop-blur px-14 py-12"
									style={{
										clipPath:
											"path('M 32 0 H 500 Q 532 0 532 32 V 55 Q 532 90 567 90 H 618 Q 650 90 650 122 V 268 Q 650 300 618 300 H 32 Q 0 300 0 268 V 32 Q 0 0 32 0 Z')",
									}}
								>
									<h3 className="max-w-[390px] text-3xl font-bold leading-tight text-white font-display">
										Get your right job and right place with Boxode.
									</h3>

									<Paragraph className="mt-9 max-w-[350px] text-xl leading-7 text-white/80">
										Be among the first founders to experience the easiest way to
										start run a business.
									</Paragraph>
									<Link
										href="/careers"
										aria-label="Apply now"
										className="group absolute bottom-12 right-14 flex items-center overflow-hidden rounded-lg border border-white/15 bg-white/10 px-5 py-3 text-base font-semibold text-white backdrop-blur-sm"
									>
										<span className="relative z-10 font-display tracking-wide transition-colors group-hover:text-black">
											Apply Now
										</span>

										<div className="relative z-10 ml-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-white">
											<svg
												width="14"
												height="14"
												viewBox="0 0 24 24"
												fill="none"
												className="text-black transition-transform duration-300 group-hover:translate-x-[5px]"
												stroke="currentColor"
												strokeWidth="3"
												strokeLinecap="round"
												strokeLinejoin="round"
											>
												<path d="M5 12h14" />
												<path d="m12 5 7 7-7 7" />
											</svg>
										</div>

										<div className="absolute left-0 top-0 h-full w-full">
											<div className="absolute right-[26px] top-[26px] h-4 w-4 -translate-y-1/2 rounded-full bg-white transition-all duration-300 group-hover:scale-[25]" />
										</div>
									</Link>
								</div>
							</div>
							{/* END CARD */}
						</div>
					</div>
				</section>
			</div>
		</main>
	)
}
