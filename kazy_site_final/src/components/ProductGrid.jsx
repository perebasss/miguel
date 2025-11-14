import ProductCard from './ProductCard'
export default 
      function ProductGrid({onAddToCart}){
      const placeholders = [1,2,3,4]
        return (
            <section className='products'>
              {placeholders.map(i=> (
                <ProductCard 
                  key={i} 
                  title={`Produto ${i}`} 
                  price={0.00} 
                  image={''} 
                  onAdd={(p) => onAddToCart && onAddToCart(p)} 
                 />
                                    )
                                )
                }
        </section>
      )
}
