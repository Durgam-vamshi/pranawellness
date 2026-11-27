import React, { useState } from 'react';
import { ViewType, Product } from '../types';
import { PRODUCTS_DATA } from '../data/mockData';
import { ShoppingBag, CheckCircle2, ShieldCheck, Sparkles, X, Plus, Minus, ArrowRight } from 'lucide-react';

interface ShopViewProps {
  onNavigate: (view: ViewType) => void;
  onAddToCart: (product: Product, quantity?: number) => void;
  onOpenCart: () => void;
}

export const ShopView: React.FC<ShopViewProps> = ({
  onNavigate,
  onAddToCart,
  onOpenCart,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedProductModal, setSelectedProductModal] = useState<Product | null>(null);
  const [modalQuantity, setModalQuantity] = useState<number>(1);

  const categories = [
    { id: 'all', label: 'All Essentials' },
    { id: 'journals', label: 'Guided Journals' },
    { id: 'aromatherapy', label: 'Botanical Aromatherapy' },
    { id: 'meditation', label: 'Meditation & Sound' },
    { id: 'teas', label: 'Calming Infusions' },
    { id: 'wellness_boxes', label: 'Curated Care Sets' },
  ];

  const filteredProducts = PRODUCTS_DATA.filter((p) => {
    if (selectedCategory === 'all') return true;
    return p.category === selectedCategory;
  });

  const handleOpenProduct = (product: Product) => {
    setSelectedProductModal(product);
    setModalQuantity(1);
  };

  const handleModalAddToCart = () => {
    if (selectedProductModal) {
      onAddToCart(selectedProductModal, modalQuantity);
      setSelectedProductModal(null);
      onOpenCart();
    }
  };

  return (
    <div className="space-y-0">
      
      {/* Header */}
      <section className="py-16 sm:py-20 border-b border-[#E8DFD0] bg-[#FCFAF6]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#A86C53]">
            The Wellness Collection
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-[#24483A]">
            Mindful Essentials for Daily Rituals
          </h1>
          <p className="text-base text-[#5A645C] max-w-2xl mx-auto leading-relaxed">
            Tangible companions for morning clarity and evening nervous system unwinding. Sustainably crafted with natural linen, organic botanicals, and zero synthetic fragrances.
          </p>

          {/* Categories */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-[#24483A] text-white shadow-xs'
                    : 'bg-white border border-[#E8DFD0] text-[#5A645C] hover:text-[#303832]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="pt-3 flex items-center justify-center gap-4 text-xs text-[#5A645C]">
            <span>Complimentary pan-India shipping above ₹1,500</span>
            <span>·</span>
            <span>Plastic-free biodegradable packaging</span>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-[#FCFAF6] rounded-3xl border border-[#E8DFD0] overflow-hidden flex flex-col hover:border-[#24483A] hover:shadow-md transition-all group"
              >
                {/* Product Image */}
                <div
                  onClick={() => handleOpenProduct(product)}
                  className="aspect-4/3 bg-[#E8DFD0] overflow-hidden relative cursor-pointer"
                >
                  {product.imageUrl ? (
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-[#5A645C]">
                      Praanawellcare Essentials
                    </div>
                  )}

                  {product.badge && (
                    <div className="absolute top-3 left-3 bg-[#24483A] text-white text-[10px] font-semibold px-2.5 py-1 rounded-md shadow-xs">
                      {product.badge}
                    </div>
                  )}

                  <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 backdrop-blur-xs text-[11px] font-medium text-[#24483A] px-2.5 py-1 rounded-md shadow-xs">
                    Quick View
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-[10px] text-[#A86C53] uppercase font-semibold tracking-wider">
                      {product.categoryLabel}
                    </span>
                    <h3
                      onClick={() => handleOpenProduct(product)}
                      className="font-serif text-xl font-medium text-[#24483A] mt-1 cursor-pointer group-hover:text-[#A86C53] transition-colors"
                    >
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#5A645C] mt-1.5 line-clamp-2 leading-relaxed">
                      {product.shortDescription}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E8DFD0] flex items-center justify-between">
                    <div>
                      <span className="text-sm font-semibold text-[#303832]">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      {product.originalPrice && (
                        <span className="text-xs text-[#5A645C] line-through ml-2">
                          ₹{product.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleOpenProduct(product)}
                        className="border border-[#24483A] text-[#24483A] hover:bg-[#24483A] hover:text-white px-3 py-2 rounded-xl text-xs font-semibold transition-colors"
                      >
                        Details
                      </button>
                      <button
                        onClick={() => {
                          onAddToCart(product);
                          onOpenCart();
                        }}
                        className="bg-[#24483A] hover:bg-[#1A342A] text-white px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ethical Statement */}
      <section className="py-12 bg-[#FCFAF6] border-t border-[#E8DFD0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#A86C53]">
            Ethical Wellness Standard
          </span>
          <p className="text-xs text-[#5A645C] leading-relaxed">
            Praanawellcare products are designed as supportive somatic anchors for mindfulness, rest, and sensory grounding. We make no unscientific health claims; our wellness products do not diagnose, treat, or replace professional psychiatric or psychological care.
          </p>
        </div>
      </section>

      {/* Product Detail Modal */}
      {selectedProductModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[#1A342A]/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#F7F4EC] rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-[#E8DFD0] relative max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setSelectedProductModal(null)}
              className="absolute top-5 right-5 p-2 text-[#5A645C] hover:text-[#303832] rounded-lg transition-colors"
              aria-label="Close product modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              <div className="aspect-square rounded-2xl overflow-hidden bg-[#E8DFD0] border border-[#E8DFD0]">
                {selectedProductModal.imageUrl ? (
                  <img
                    src={selectedProductModal.imageUrl}
                    alt={selectedProductModal.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs text-[#5A645C]">
                    Praanawellcare
                  </div>
                )}
              </div>

              <div className="space-y-3 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-semibold text-[#A86C53] uppercase tracking-wider">
                    {selectedProductModal.categoryLabel}
                  </span>
                  <h3 className="font-serif text-2xl font-medium text-[#24483A] mt-0.5">
                    {selectedProductModal.name}
                  </h3>
                  <p className="text-xs text-[#5A645C] mt-1">
                    {selectedProductModal.subtitle}
                  </p>

                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-lg font-semibold text-[#303832]">
                      ₹{selectedProductModal.price.toLocaleString('en-IN')}
                    </span>
                    {selectedProductModal.originalPrice && (
                      <span className="text-xs text-[#5A645C] line-through">
                        ₹{selectedProductModal.originalPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-[#5A645C] mt-3 leading-relaxed">
                    {selectedProductModal.description}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-[#E8DFD0]">
                  {/* Quantity */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#5A645C]">Quantity:</span>
                    <div className="flex items-center border border-[#E8DFD0] bg-white rounded-lg">
                      <button
                        onClick={() => setModalQuantity(Math.max(1, modalQuantity - 1))}
                        className="p-1.5 text-[#5A645C] hover:text-[#303832]"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-xs font-semibold text-[#303832]">
                        {modalQuantity}
                      </span>
                      <button
                        onClick={() => setModalQuantity(modalQuantity + 1)}
                        className="p-1.5 text-[#5A645C] hover:text-[#303832]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={handleModalAddToCart}
                    className="w-full bg-[#24483A] hover:bg-[#1A342A] text-white py-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Basket (₹{(selectedProductModal.price * modalQuantity).toLocaleString('en-IN')})</span>
                  </button>
                </div>

              </div>

            </div>

            {/* Specifications & Materials */}
            <div className="mt-6 pt-6 border-t border-[#E8DFD0] space-y-3 text-xs text-[#5A645C]">
              <div>
                <h4 className="font-semibold text-[#303832] uppercase tracking-wider text-[11px] mb-1.5">
                  Materials & Specifications
                </h4>
                <ul className="space-y-1 list-disc list-inside">
                  {selectedProductModal.materials.map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                  {selectedProductModal.dimensions && (
                    <li>Dimensions: {selectedProductModal.dimensions}</li>
                  )}
                </ul>
              </div>

              <div className="p-3 bg-white rounded-xl border border-[#E8DFD0] text-[11px]">
                <strong className="text-[#24483A]">Ethical Integrity: </strong>
                {selectedProductModal.ethicsNote}
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
