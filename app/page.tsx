import {
	Container,
	Filters,
	ProductsGroupList,
	Title,
	TopBar,
} from '@/components/shared'

export default function Home() {
	return (
		<>
			<Container className='mt-10'>
				<Title text='Все пиццы' size='lg' className='font-extrabold' />
			</Container>
			<TopBar />
			<Container className='mt-10 pb-10 '>
				<div className='flex gap-[80px]'>
					<div className='w-[250px]'>
						<Filters />
					</div>
					<div className='flex-1'>
						<ProductsGroupList
						categoryId={1}
							title='Пиццы'
							items={[
								{
									id: 1,
									name: 'Pizza 1',
									imageUrl:
										'https://media.dodostatic.net/image/r:584x584/0197d0d4283575589ff0032eadd7cb68.avif',
									price: 550,
									items: [
										{
											price: 550,
										},
									],
								},
								{
									id: 1,
									name: 'Pizza 1',
									imageUrl:
										'https://media.dodostatic.net/image/r:584x584/0197d0d4283575589ff0032eadd7cb68.avif',
									price: 550,
									items: [
										{
											price: 550,
										},
									],
								},
								{
									id: 1,
									name: 'Pizza 1',
									imageUrl:
										'https://media.dodostatic.net/image/r:584x584/0197d0d4283575589ff0032eadd7cb68.avif',
									price: 550,
									items: [
										{
											price: 550,
										},
									],
								},
								{
									id: 1,
									name: 'Pizza 1',
									imageUrl:
										'https://media.dodostatic.net/image/r:584x584/0197d0d4283575589ff0032eadd7cb68.avif',
									price: 550,
									items: [
										{
											price: 550,
										},
									],
								},
								{
									id: 1,
									name: 'Pizza 1',
									imageUrl:
										'https://media.dodostatic.net/image/r:584x584/0197d0d4283575589ff0032eadd7cb68.avif',
									price: 550,
									items: [
										{
											price: 550,
										},
									],
								},
								{
									id: 1,
									name: 'Pizza 1',
									imageUrl:
										'https://media.dodostatic.net/image/r:584x584/0197d0d4283575589ff0032eadd7cb68.avif',
									price: 550,
									items: [
										{
											price: 550,
										},
									],
								},
							]}
						/>
						<ProductsGroupList
							title='Комбо'
							categoryId={2}
							items={[
								{
									id: 1,
									name: 'Pizza 1',
									imageUrl:
										'https://media.dodostatic.net/image/r:584x584/0197d0d4283575589ff0032eadd7cb68.avif',
									price: 550,
									items: [
										{
											price: 550,
										},
									],
								},
								{
									id: 1,
									name: 'Pizza 1',
									imageUrl:
										'https://media.dodostatic.net/image/r:584x584/0197d0d4283575589ff0032eadd7cb68.avif',
									price: 550,
									items: [
										{
											price: 550,
										},
									],
								},
								{
									id: 1,
									name: 'Pizza 1',
									imageUrl:
										'https://media.dodostatic.net/image/r:584x584/0197d0d4283575589ff0032eadd7cb68.avif',
									price: 550,
									items: [
										{
											price: 550,
										},
									],
								},
								{
									id: 1,
									name: 'Pizza 1',
									imageUrl:
										'https://media.dodostatic.net/image/r:584x584/0197d0d4283575589ff0032eadd7cb68.avif',
									price: 550,
									items: [
										{
											price: 550,
										},
									],
								},
								{
									id: 1,
									name: 'Pizza 1',
									imageUrl:
										'https://media.dodostatic.net/image/r:584x584/0197d0d4283575589ff0032eadd7cb68.avif',
									price: 550,
									items: [
										{
											price: 550,
										},
									],
								},
								{
									id: 1,
									name: 'Pizza 1',
									imageUrl:
										'https://media.dodostatic.net/image/r:584x584/0197d0d4283575589ff0032eadd7cb68.avif',
									price: 550,
									items: [
										{
											price: 550,
										},
									],
								},
							]}
						/>
					</div>
				</div>
			</Container>
		</>
	)
}
