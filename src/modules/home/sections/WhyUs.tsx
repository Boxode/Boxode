import { Paragraph, Subheading } from '@/core/design-system/Text'
import Image from '@/core/design-system/Image'
import SPill from '@/core/design-system/sPill'

export default function WhyUs() {
	return (
		<section className='relative overflow-hidden px-4 py-16 sm:px-6 lg:px-10'>
			<div className='flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-center'>
				<Subheading className='text-white font-semibold'>Built for you</Subheading>
				<Paragraph className='text-gray-400 text-base max-w-full lg:max-w-[700px] uppercase lg:text-right'>
					Our Philosophy
				</Paragraph>
			</div>
			<div className='mt-6 flex flex-col-reverse gap-6 lg:flex-row'>
				<div className='relative w-full max-w-[700px] aspect-square overflow-hidden rounded-2xl shadow-lg shadow-black/50'>
					<div className='absolute bottom-0 left-0 w-full z-10'>
						<div className='absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent w-full' />
						<div className='relative p-6'>
							<span className='text-sm uppercase tracking-wider text-blue-200 font-semibold'>
								Collaboration
							</span>
							<Subheading className='text-white font-semibold'>United by Code</Subheading>
							<Paragraph className='text-gray-300 text-base max-w-[600px]'>
								Our team works in perfect synesrgy to deliver robust solutions
								that exceed expectations.
							</Paragraph>
						</div>
					</div>
					<Image
						src='/img/Office.webp'
						alt='Office'
						width={1920}
						height={1080}
						className='w-full h-full object-cover select-none object-[30%_50%]'
						isLazy
						decoding='async'
					/>
				</div>

				<div className='pl-0 w-full lg:pl-6'>
					<div className='w-full h-48 overflow-hidden rounded-2xl shadow-lg shadow-black/50 sm:h-64'>
						<Image
							src='/img/Office2.webp'
							alt='Office'
							width={1920}
							height={1080}
							className='w-full h-full object-cover select-none object-[50%_20%]'
							isLazy
							decoding='async'
						/>
					</div>

					<Paragraph className='max-w-full lg:max-w-screen-lg pt-6 text-lg sm:pt-10 sm:text-2xl text-white'>
						We are your{' '}
						<span className='font-semibold text-blue-500'>strategic ally</span> in
						the ever-evolving world of software development. At Boxode, we{' '}
						<span className='font-semibold text-blue-500'>
							transform ideas into scalable, innovative solutions
						</span>{' '}
						by leveraging cutting-edge technology and industry expertise. From{' '}
						<span className='font-semibold text-blue-500'>
							concept to deployment
						</span>
						, we empower{' '}
						<span className='font-semibold text-blue-500'>
							businesses, startups, and companies of all sizes
						</span>{' '}
						to achieve their{' '}
						<span className='font-semibold text-blue-500'>digital goals</span> with{' '}
						<span className='font-semibold text-blue-500'>
							precision and efficiency
						</span>
						.
					</Paragraph>

					<div className='flex items-start justify-start pt-6 sm:pt-10'>
						<SPill textPrimary='Discover More' href='/about-us' />
					</div>
				</div>
			</div>
			<div className='hidden md:block absolute -top-16 -right-40 w-[700px] h-[700px] bg-gradient-to-b from-black to-[#1c4d70] pointer-events-none rounded-full blur-3xl rotate-[35deg] -z-10' />
			<div className='hidden md:block absolute -bottom-16 -left-40 w-[700px] h-[700px] bg-gradient-to-b from-orange-800/30 to-black pointer-events-none rounded-full blur-3xl rotate-[135deg] -z-10' />
		</section>
	)
}
