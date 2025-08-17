import { Plus } from 'lucide-react'
import Link from 'next/link'
import * as React from 'react'
import { Button } from '../ui'
import { Title } from './title'

interface ProductCardProps {
	id: number
	name: string
	price: number
	imageUrl: string
	className?: string
}

export const ProductCard: React.FC<ProductCardProps> = ({
	className,
	name,
	imageUrl,
	price,
	id,
}) => {
	return (
		<div className={className}>
			<Link href={`/product/${id}`}>
				<div className='flex justify-center p-6 bg-secondary rounded-lg h-[260px]'>
					<img className='w-[215] h-[215]' alt={name} src={imageUrl} />
				</div>
				<Title text={name} size='sm' className='mb-1 mt-3 font-bold' />
				<p className='text-sm text-gray-400'>
					Мясной соус болоньезе, соус бургер, соленые огурчики, томаты, красный
					лук, моцарелла
				</p>
				<div className='flex justify-between items-center mt-4'>
					<span className='text-[20px]'>
						от <b>{price} ₽</b>
					</span>

					<Button variant='secondary' className='text-base font-bold'>
						<Plus size={20} className='mr-1' />
						Добавить
					</Button>
				</div>
			</Link>
		</div>
	)
}
