'use client'
import { cn } from '@/lib/utils'
import * as React from 'react'
import { useIntersection } from 'react-use'
import { ProductCard } from './product-card'
import { Title } from './title'
import { useCategoryStore } from '@/store/category'

interface Product {
	id: number
	name: string
	imageUrl: string
	items: { price: number }[]
}

interface ProductsGroupListProps {
	title: string
	items: Product[]
	listClassName?: string
	categoryId: number
	className?: string
}

export const ProductsGroupList: React.FC<ProductsGroupListProps> = ({
	className,
	title,
	items,
	categoryId,
	listClassName,
}) => {
	const setActiveCategoryId = useCategoryStore(state => state.setActiveId)
	const intersectionRef = React.useRef<HTMLDivElement>(null!)
	const intersection = useIntersection(intersectionRef, {
		threshold: 0.4,
	})


	React.useEffect(() => {
		if (intersection?.isIntersecting) {
			setActiveCategoryId(categoryId)
		}
	}, [categoryId, intersection?.isIntersecting, setActiveCategoryId])

	return (
		<div className={className} id={title} ref={intersectionRef}>
			<Title text={title} size='lg' className='font-extrabold mb-5' />

			<div className={cn('grid grid-cols-3 gap-[50px]', listClassName)}>
				{items.map((product, i) => (
					<ProductCard
						key={i}
						id={product.id}
						name={product.name}
						imageUrl={product.imageUrl}
						price={product.items[0].price}
					/>
				))}
			</div>
		</div>
	)
}
