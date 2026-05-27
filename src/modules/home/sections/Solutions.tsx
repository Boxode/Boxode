import { CardSpotlight } from '@/core/components/ui/card-spotlight'
import Image from '@/core/design-system/Image'
import { Paragraph, Subheading } from '@/core/design-system/Text'
import { TechPill } from '@/core/design-system/PillTech'
import Brackets from '@/core/components/ui/icons/brackets'
import WebDev from '@/core/components/ui/icons/webdev'
import Cloud from '@/core/components/ui/icons/cloud'
import AIBrain from '@/modules/core/components/ui/icons/ai-brain'
import Mobile from '@/modules/core/components/ui/icons/mobile'
import MobileDev from '@/modules/core/components/ui/icons/mobile-dev'

export default function Solutions() {
	return (
		<section className='relative overflow-hidden px-4 py-20 sm:px-6 lg:px-10'>
			<div className='flex flex-col items-start justify-between gap-4 pb-5 lg:flex-row lg:items-center'>
				<Subheading className='text-3xl mb-4 text-white font-semibold'>
					Our Solutions
				</Subheading>
				<Paragraph className='max-w-2xl text-left text-gray-500 lg:text-right'>
					Discover our ecosystem of cutting-edge technologies designed to scale
					your business into the future.
				</Paragraph>
			</div>
			<div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-4'>
				<div className='h-auto md:col-span-2 lg:col-span-3 lg:row-span-2 group'>
					<CardSpotlight className='h-full overflow-hidden flex flex-col' colors={[
						[250, 204, 21],
						[245, 158, 11]
					]}>
						<div className='relative z-20 flex h-full flex-col justify-between'>
							<div className='mb-4 text-xl font-bold bg-gradient-to-b from-yellow-900 to-yellow-700 flex items-center justify-center size-10 rounded-md md:mb-0'>
								<WebDev className='size-6 text-yellow-400' stroke='currentColor' color='currentColor' />
							</div>
							<div className='mt-0 flex flex-1 flex-col items-start justify-between gap-6 md:mt-4 md:flex-row'>
								<div className='max-w-xl'>
									<Subheading className='text-lg font-semibold text-white'>
										Web Development
									</Subheading>
									<Paragraph className='pt-5 text-base leading-relaxed text-gray-400'>
										We build high-performance, scalable web applications with
										modern frameworks. Experience lightning-fast load times and
										seamless interactivity tailored to your users.
									</Paragraph>
								</div>
								<div className='hidden shrink-0 relative overflow-hidden transition-all duration-200 ease-in-out group-hover:scale-110 group-hover:rotate-[-25deg] md:block'>
									<Brackets
										className='size-36 rotate-[25deg] text-gray-600 group-hover:text-yellow-700 group-hover:ease-in-out'
										stroke='currentColor'
										color='currentColor'
									/>
								</div>
							</div>
							<div className='relative z-20 gap-3 pt-3 flex-wrap hidden md:flex'>
								<TechPill
									text='React'
									image='/technologies/react.svg'
									className='text-white'
								/>
								<TechPill
									text='Next.js'
									image='/technologies/nextjs.svg'
									className='text-white'
								/>
								<TechPill
									text='Astro'
									image='/technologies/astro.svg'
									className='text-white'
								/>
								<TechPill
									text='Typescript'
									image='/technologies/typescript.svg'
									className='text-white'
								/>
							</div>
						</div>
					</CardSpotlight>
				</div>

				<div className='h-auto lg:row-span-2'>
					<CardSpotlight
						className='h-full overflow-hidden flex flex-col'
						colors={[
							[16, 185, 129],
							[52, 211, 153]
						]}
					>
						<div className='relative z-20 flex h-full flex-col justify-between'>
							<div className='text-xl font-bold bg-gradient-to-b from-green-900 to-green-700 flex items-center justify-center size-10 rounded-md md:mb-0'>
								<AIBrain className='size-6 text-green-400' stroke='currentColor' color='currentColor' />
							</div>
							<div className='mt-4 flex flex-1 items-start'>
								<div className='max-w-xs'>
									<Subheading className='text-base text-white font-semibold'>
										AI Integration
									</Subheading>
									<Paragraph className='pt-5 text-sm leading-relaxed text-gray-400'>
										Leverage the power of LLMs and machine learning to automate complex workflows and gain predictive insights.
									</Paragraph>
								</div>
							</div>
						</div>
					</CardSpotlight>
				</div>

				<div className='h-auto lg:row-span-2 group'>
					<CardSpotlight
						className='h-full overflow-hidden flex flex-col'
						colors={[
							[59, 130, 246],
							[37, 99, 235]
						]}
					>
						<div className='relative z-20 flex h-full flex-col justify-between'>
							<div className='mb-4 text-xl font-bold bg-gradient-to-b from-blue-900 to-blue-700 flex items-center justify-center size-10 rounded-md md:mb-0'>
								<Cloud className='size-6 text-blue-400' stroke='currentColor' color='currentColor' />
							</div>
							<div className='mt-0 flex flex-1 flex-col items-start justify-between gap-6 md:mt-4 md:flex-row'>
								<div className='max-w-xs'>
									<Subheading className='text-base text-white font-semibold'>
										Cloud Infrastructure
									</Subheading>
									<Paragraph className='pt-5 text-sm leading-relaxed text-gray-400'>
										Secure, serverless architectures that scale automatically with your demand. AWS, Azure, and Google Cloud experts.
									</Paragraph>
								</div>
							</div>
						</div>
					</CardSpotlight>
				</div>

				<div className='h-auto md:col-span-2 lg:col-span-3 lg:row-span-2 group'>
					<CardSpotlight
						className='h-full overflow-hidden flex flex-col'
						colors={[
							[124, 45, 18],
							[194, 65, 12]
						]}
					>
						<div className='relative z-20 flex h-full flex-col justify-between'>
							<div className='mb-4 text-xl font-bold bg-gradient-to-b from-orange-900 to-orange-700 flex items-center justify-center size-10 rounded-md md:mb-0'>
								<Mobile className='size-6 text-orange-400' stroke='currentColor' color='currentColor' />
							</div>
							<div className='mt-0 flex flex-1 flex-col items-start justify-between gap-6 md:mt-4 md:flex-row group'>
								<div className='max-w-xl'>
									<Subheading className='text-lg text-white font-semibold'>
										Mobile Apps
									</Subheading>
									<Paragraph className='pt-5 text-base leading-relaxed text-gray-400'>
										Native and cross-platform applications that deliver exceptional user experiences on iOS and Android devices.
									</Paragraph>
								</div>
								<div className='hidden shrink-0 relative overflow-hidden transition-all duration-200 ease-in-out group-hover:scale-110 group-hover:rotate-[-25deg] md:block'>
									<MobileDev
										className='size-36 rotate-[25deg] text-gray-600 group-hover:text-orange-700 group-hover:ease-in-out'
										stroke='currentColor'
										color='currentColor'
									/>
								</div>
							</div>
							<div className='relative z-20 gap-3 pt-3 flex-wrap hidden md:flex'>
								<TechPill
									text='React Native'
									image='/technologies/react.svg'
									className='text-white'
								/>
								<TechPill
									text='Next.js'
									image='/technologies/nextjs.svg'
									className='text-white'
								/>
								<TechPill
									text='Astro'
									image='/technologies/astro.svg'
									className='text-white'
								/>
								<TechPill
									text='Typescript'
									image='/technologies/typescript.svg'
									className='text-white'
								/>
							</div>
						</div>
					</CardSpotlight>
				</div>
			</div>
		</section>
	)
}
