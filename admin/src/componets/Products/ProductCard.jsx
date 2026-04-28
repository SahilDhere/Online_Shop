const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-blue-100/40 transition-all duration-500 group flex flex-col h-full overflow-hidden">
      
      {/* Image Container */}
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-gray-50">
        <img
          src={`http://localhost:5000/images/${product.image}`}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Category Badge - Glass Effect */}
        <div className="absolute top-4 left-4">
          <span className="bg-white/70 backdrop-blur-md border border-white/20 text-gray-800 text-[10px] font-black px-3 py-1.5 rounded-xl uppercase tracking-widest shadow-sm">
            {product.category}
          </span>
        </div>

        {/* Gradient Overlay for subtle depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      {/* Product Details */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-extrabold text-gray-900 line-clamp-1 mb-2 group-hover:text-blue-600 transition-colors duration-300">
          {product.name}
        </h3>

        <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 flex-grow mb-6">
          {product.description}
        </p>

        {/* Price & Status Footer */}
        <div className="flex items-center justify-between pt-5 border-t border-gray-50">
          <div className="flex flex-col">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">Price</span>
            <span className="text-2xl font-black text-blue-600 tracking-tight">
              ₹{Number(product.price).toLocaleString('en-IN')}
            </span>
          </div>
          
          <div className="flex items-center bg-green-50 px-3 py-1.5 rounded-full border border-green-100">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse mr-2"></span>
            <span className="text-[10px] font-black text-green-700 uppercase tracking-tight">Available</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;