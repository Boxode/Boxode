import { ArrowRight } from "lucide-react"

import { cn } from "@/lib/utils"

export function InteractiveHoverButton({
	children,
	className,
	href,
	...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement>) {
	return (
		<a
			href={href}
			className={cn(
				"group relative inline-flex w-auto cursor-pointer items-center justify-center overflow-hidden rounded-full border bg-transparent backdrop-blur-sm border-white/30 p-6 px-20 text-center text-xl font-display font-semibold leading-none",
				className
			)}
			{...props}
		>
			<div className="flex items-center justify-center gap-2">
				<div className="bg-white h-2 w-2 shrink-0 rounded-full transition-all duration-300 group-hover:scale-[100.8]"></div>
				<span className="inline-block text-white transition-all duration-300 group-hover:translate-x-12 group-hover:opacity-0">
					{children}
				</span>
			</div>
			<div className="text-black pointer-events-none absolute inset-0 z-10 flex translate-x-12 items-center justify-center gap-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
				<span>{children}</span>
				<ArrowRight />
			</div>
		</a>
	)
}
