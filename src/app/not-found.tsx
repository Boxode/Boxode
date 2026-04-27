"use client"
import Radar from '@/core/components/ui/icons/radar'
import Rocket from '@/core/components/ui/icons/rocket'
import { Paragraph } from '@/core/design-system/Text'
import { StarsBackground } from '@/core/components/ui/StarsBg'

export default function NotFound() {
	return (
		<div className="min-h-screen bg-black text-white relative overflow-hidden flex flex-col">
			<main className="flex-1 flex flex-col items-center justify-center relative">
				<h1 className="text-[180px] md:text-[400px] font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-transparent md:tracking-widest -top-4 md:top-0 leading-none relative z-10 font-accent">
					404
				</h1>
				<div className="flex flex-col gap-6 justify-center items-center z-30">
				<Paragraph className="text-lg md:text-3xl text-white mt-4 relative z-30 font-mono font-bold">
					SYSTEM ANOMALY: SIGNAL LOST
				</Paragraph>
					<Paragraph className="text-lg md:text-xl text-zinc-400 relative z-30 font-accent">
					Your connection has drifted into an uncharted sector of the void. Navigation coordinates corrupted.
				</Paragraph>
				<div className="flex md:flex-row flex-col items-center justify-center gap-4">
					<a href='/' className="relative text-white text-sm tracking-widest px-8 py-4 flex items-center justify-center gap-3 hover:bg-white transition-colors border border-white/50 backdrop-blur-md overflow-hidden group hover:text-black font-accent font-semibold">
						<div className="absolute inset-0 w-full h-full bg-gradient-to-b from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
						<div className="absolute top-0 left-0 w-[200%] h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[scan_1.5s_linear_infinite]"></div>
						<Rocket className='size-5' color='currentColor' stroke='currentColor' />
						RETURN TO BASE
					</a>
					<a href='/help' className="bg-transparent text-white text-sm tracking-widest px-8 py-4 flex items-center justify-center gap-3 border border-white/30 hover:border-white hover:bg-white/10 transition-all backdrop-blur-sm group relative font-accent">
						<div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white"></div>
						<div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white"></div>
						<Radar className='size-5' color='currentColor' stroke='currentColor' />
						REPORT ANOMALY
					</a>
				</div>
				</div>
			</main>
			<StarsBackground />
			<div className="absolute top-[45%] left-1/2 z-20 -translate-x-1/2 w-[1600px] h-[1600px] md:w-[2400px] md:h-[2400px] pointer-events-none">
				<div
					className="absolute inset-[-60px] rounded-full blur-[80px] opacity-70"
					style={{
						background: 'conic-gradient(from 180deg, transparent 120deg, rgba(255,255,255,0.1) 180deg, transparent 240deg)',
					}}
				/>
				<div
					className="absolute inset-[-30px] rounded-full blur-[40px] opacity-50"
					style={{
						background: 'conic-gradient(from 180deg, transparent 130deg, rgba(255,255,255,0.2) 180deg, transparent 230deg)',
					}}
				/>
				<div
					className="absolute inset-0 rounded-full blur-[8px] animate-[pulse_3s_linear_infinite]"
					style={{
						boxShadow: '0 -2px 20px 0 rgba(255,255,255,0.2), 0 -4px 40px 0 rgba(255,255,255,0.3)',
					}}
				/>
				<div
					className="absolute inset-0 rounded-full bg-black"
				/>
			</div>
		</div>
	)
}
