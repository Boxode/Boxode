"use client"

import { useState } from "react"
import { Heading, Paragraph } from "@/core/design-system/Text"
import { ArrowLeft, ArrowRight } from 'lucide-react'

type ContactErrors = {
	name?: string
	email?: string
	message?: string
	subject?: string
}

export default function ContactSection() {
	const [errors, setErrors] = useState<ContactErrors>({})

	const validateForm = (name: string, email: string, message: string, subject?: string) => {
		const newErrors: ContactErrors = {}

		if (!name.trim()) {
			newErrors.name = "El nombre es obligatorio"
		}

		if (!email.trim()) {
			newErrors.email = "El correo es obligatorio"
		} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			newErrors.email = "Ingresa un correo válido"
		}

		if (!message.trim()) {
			newErrors.message = "El mensaje es obligatorio"
		} else if (message.length < 10) {
			newErrors.message = "El mensaje debe tener al menos 10 caracteres"
		}

		// Subject is optional; if provided, require minimal length
		if (subject && subject.trim() && subject.trim().length < 3) {
			newErrors.subject = "El asunto debe tener al menos 3 caracteres"
		}

		setErrors(newErrors)

		return Object.keys(newErrors).length === 0
	}

	const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault()

		const formData = new FormData(event.currentTarget)

		const name = formData.get("name") as string
		const email = formData.get("email") as string
		const subject = (formData.get("subject") as string) || ""
		const message = formData.get("message") as string

		const isValid = validateForm(name, email, message, subject)

		if (!isValid) return

		console.log({ name, email, subject, message })
	}

	return (
		<section className="relative min-h-screen overflow-hidden px-6 py-20 text-white sm:px-10 lg:px-20">
			{/* Glow principal */}
			<div className="pointer-events-none absolute bottom-0 right-0 h-[520px] w-[720px] rounded-full bg-blue-500/70 blur-[120px]" />

			{/* Glow oscuro encima */}
			<div className="pointer-events-none absolute bottom-0 right-[20%] h-[340px] w-[620px] rounded-full bg-black/70 blur-[90px]" />

			{/* Contenedor */}
			<div className="relative z-10 mx-auto max-w-[1500px]">
				<div className="rounded-[2rem] bg-black/70 px-6 py-12 backdrop-blur-sm sm:px-10 lg:px-20 lg:py-24">
					<Heading className="max-w-3xl text-5xl font-semibold tracking-tight text-[#d9e9ff] sm:text-6xl lg:text-7xl">
						We&apos;re here to help
					</Heading>

					<div className="mt-16 grid items-start gap-12 lg:grid-cols-[1fr_1fr]">
						{/* Form */}
						<form onSubmit={handleSubmit} className="max-w-[620px] space-y-8">
							{/* Subject */}
							<div className="space-y-3">
								<label
									htmlFor="subject"
									className="block text-xl font-semibold text-white font-accent"
								>
									Subject
								</label>

								<input
									id="subject"
									name="subject"
									type="text"
									placeholder="e.g. Collaboration inquiry"
									className={`h-14 font-accent w-full rounded-lg border bg-[#111216] px-5 text-lg text-white outline-none transition placeholder:text-white/35 focus:border-blue-200/70 focus:ring-4 focus:ring-blue-200/10 ${errors.subject ? "border-red-500" : "border-white/5"
										}`}
								/>

								{errors.subject && (
									<p className="text-sm font-medium text-red-400 font-accent">{errors.subject}</p>
								)}
							</div>
							{/* Name */}
							<div className="space-y-3">
								<label
									htmlFor="name"
									className="block text-xl font-semibold text-white font-accent"
								>
									Name
								</label>

								<input
									id="name"
									name="name"
									type="text"
									placeholder="e.g. John Smith"
									className={`h-14 w-full rounded-lg border bg-[#111216] px-5 text-lg text-white outline-none transition placeholder:text-white/35 focus:border-blue-200/70 focus:ring-4 focus:ring-blue-200/10 ${errors.name ? "border-red-500" : "border-white/5"
										}`}
								/>

								{errors.name && (
									<p className="text-sm font-medium font-accent text-red-400">
										{errors.name}
									</p>
								)}
							</div>

							{/* Email */}
							<div className="space-y-3">
								<label
									htmlFor="email"
									className="block text-xl font-semibold text-white font-accent"
								>
									Email address
								</label>

								<input
									id="email"
									name="email"
									type="email"
									placeholder="e.g. example@gmail.com"
									className={`h-14 font-accent w-full rounded-lg border bg-[#111216] px-5 text-lg text-white outline-none transition placeholder:text-white/35 focus:border-blue-200/70 focus:ring-4 focus:ring-blue-200/10 ${errors.email ? "border-red-500" : "border-white/5"
										}`}
								/>

								{errors.email && (
									<p className="text-sm font-medium font-accent text-red-400">
										{errors.email}
									</p>
								)}
							</div>

							{/* Message */}
							<div className="space-y-3">
								<label
									htmlFor="message"
									className="block text-xl font-semibold text-white font-accent"
								>
									Message
								</label>

								<textarea
									id="message"
									name="message"
									placeholder="Let us know how we can help"
									rows={6}
									className={`min-h-[190px] w-full resize-none font-accent rounded-lg border bg-[#111216] px-5 py-4 text-lg text-white outline-none transition placeholder:text-white/35 focus:border-blue-200/70 focus:ring-4 focus:ring-blue-200/10 ${errors.message ? "border-red-500" : "border-white/5"
										}`}
								/>

								{errors.message && (
									<p className="text-sm font-medium font-accent text-red-400">
										{errors.message}
									</p>
								)}
							</div>

							{/* Button */}
							<button
								type="submit"
								className="rounded-full bg-white px-8 py-4 text-lg font-semibold font-accent text-black transition hover:bg-[#d9e4ff]"
							>
								Send message
							</button>
						</form>

						{/* Review card */}
						<div className="relative mt-4 min-h-[560px] overflow-hidden rounded-[1.5rem] border border-white/10 bg-black/35 p-8 backdrop-blur-sm lg:mt-0">
							{/* Glow del borde superior central */}
							<div className="pointer-events-none absolute left-1/2 top-0 h-px w-[260px] -translate-x-1/2 bg-gradient-to-r from-transparent via-blue-200/70 to-transparent" />

							{/* Luz vertical hacia abajo */}
							<div className="pointer-events-none absolute left-1/2 top-0 h-[260px] w-[420px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(96,165,250,0.24),rgba(96,165,250,0.1)_35%,transparent_70%)] blur-[18px]" />

							{/* Oscurece laterales */}
							<div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_0%,transparent_28%,rgba(0,0,0,0.35)_75%)]" />

							<div className="relative z-10 flex items-center justify-between">
								<img
									src="/svg/WLWT.svg"
									alt="Boxode logo"
									className="h-12 object-contain"
									loading="eager"
								/>

								<div className="flex items-center gap-3">
									<button
										type="button"
										className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/40 transition hover:bg-white/10 hover:text-white"
										aria-label="Previous testimonial"
									>
										<ArrowLeft size={16} />
									</button>

									<button
										type="button"
										className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/40 transition hover:bg-white/10 hover:text-white"
										aria-label="Next testimonial"
									>
										<ArrowRight size={16} />
									</button>
								</div>
							</div>

							<div className="absolute bottom-12 left-8 right-8 z-10">
								<Paragraph className="max-w-[600px] text-xl font-medium leading-relaxed text-white/65">
									&quot;Boxode transformed our development process. The intuitive interface and powerful features have made our team more efficient and collaborative. Highly recommended!&quot;
								</Paragraph>

								<div className="mt-8 text-3xl font-bold tracking-tight">
									<span className="block text-white font-testimonial">John Doe</span>
									<span className="block text-white/50 text-base font-medium font-accent">
										CEO of TechCorp
									</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}
