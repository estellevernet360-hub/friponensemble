import { useMemo, useState } from "react";

type CategoryName = "Femmes" | "Hommes" | "Enfants" | "Accessoires";
type FilterName = "Tous" | CategoryName;

type Category = {
  name: CategoryName;
  description: string;
  icon: string;
};

type Product = {
  title: string;
  price: string;
  size: string;
  category: CategoryName;
  link: string;
  image: string;
};

const categories: Category[] = [
  { name: "Femmes", description: "Robes, pulls, vestes et pépites du quotidien.", icon: "👗" },
  { name: "Hommes", description: "Sweats, jeans, chemises et basiques stylés.", icon: "🧥" },
  { name: "Enfants", description: "Petits vêtements doux pour les grands mouvements.", icon: "🧒" },
  { name: "Accessoires", description: "Sacs, ceintures, foulards et détails qui changent tout.", icon: "👜" },
];

const products: Product[] = [
  {
    title: "Pull noir col roulé",
    price: "3€",
    size: "Taille M",
    category: "Femmes",
    link: "https://www.vinted.fr/member/254185808",
    image: "https://picsum.photos/600/800?random=1",
  },
  {
    title: "Sweat UCLA noir",
    price: "4€",
    size: "Taille M",
    category: "Femmes",
    link: "https://www.vinted.fr/member/254185808",
    image: "https://picsum.photos/600/800?random=2",
  },
];

function ProductCard({ product }: { product: Product }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-rose-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg hover:shadow-rose-100">
      <div className="flex h-80 items-center justify-center bg-rose-50 p-4">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain"
        />
      </div>
      <div className="p-4">
        <div className="mb-2 flex items-center justify-between gap-3">
          <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700">
            {product.category}
          </span>
          <span className="text-lg font-black text-rose-600">{product.price}</span>
        </div>
        <h4 className="font-bold text-zinc-900">{product.title}</h4>
        <p className="mt-1 text-sm text-zinc-500">{product.size}</p>
        <a
          href={product.link}
          target="_blank"
          rel="noreferrer"
          className="mt-4 block rounded-xl bg-rose-600 py-2 text-center text-sm font-semibold text-white transition hover:bg-rose-700"
        >
          Acheter sur Vinted
        </a>
      </div>
    </article>
  );
}

export default function FriponEnsembleSite() {
  const [activeCategory, setActiveCategory] = useState<FilterName>("Tous");
  const [visibleCount, setVisibleCount] = useState(6);

  const filterButtons: FilterName[] = ["Tous", ...categories.map((category) => category.name)];

  const filteredProducts = useMemo(() => {
    if (activeCategory === "Tous") {
      return products;
    }
    return products.filter((product) => product.category === activeCategory);
  }, [activeCategory]);

  const displayedProducts = filteredProducts.slice(0, visibleCount);
  const canLoadMore = visibleCount < filteredProducts.length;

  const handleCategoryChange = (category: FilterName) => {
    setActiveCategory(category);
    setVisibleCount(6);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 via-white to-pink-50 text-zinc-900">
      <header className="border-b border-rose-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-2xl font-black tracking-tight text-rose-600">FriponEnsemble</h1>
            <p className="text-sm text-zinc-500">Ta vitrine douce et rose reliée à Vinted</p>
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-7xl px-6 pb-6 pt-12">
          <div className="rounded-[2rem] bg-gradient-to-r from-rose-600 to-pink-500 p-8 text-white shadow-lg shadow-rose-200">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-100">Friperie en ligne</p>
            <h2 className="mt-3 text-4xl font-black">Des trouvailles d’occasion à shopper sur Vinted</h2>
            <p className="mt-4 max-w-2xl text-rose-50">
              Parcours les articles, filtre par catégorie, puis ouvre directement la fiche Vinted pour acheter en toute sécurité.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-4">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {categories.map((category) => (
              <button
                key={category.name}
                onClick={() => handleCategoryChange(category.name)}
                className={`rounded-2xl border bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg hover:shadow-rose-100 ${
                  activeCategory === category.name ? "border-rose-300 ring-2 ring-rose-100" : "border-rose-100"
                }`}
              >
                <div className="text-3xl">{category.icon}</div>
                <h3 className="mt-3 text-lg font-bold">{category.name}</h3>
                <p className="mt-1 text-sm text-zinc-600">{category.description}</p>
              </button>
            ))}
          </div>
        </section>

        <section id="produits" className="mx-auto max-w-7xl px-6 py-10">
          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-500">Produits</p>
              <h3 className="mt-2 text-3xl font-black">Le dressing FriponEnsemble</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {filterButtons.map((button) => (
                <button
                  key={button}
                  onClick={() => handleCategoryChange(button)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    activeCategory === button
                      ? "bg-rose-600 text-white"
                      : "border border-rose-200 bg-white text-zinc-700 hover:bg-rose-50"
                  }`}
                >
                  {button}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6 rounded-2xl border border-rose-100 bg-white px-5 py-4 shadow-sm">
            <p className="text-sm font-semibold text-rose-600">Filtre actif</p>
            <p className="text-sm text-zinc-600">
              {activeCategory === "Tous"
                ? `${filteredProducts.length} article(s) visible(s) dans tout le dressing`
                : `${filteredProducts.length} article(s) dans la catégorie ${activeCategory}`}
            </p>
          </div>

          {displayedProducts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-rose-200 bg-white p-10 text-center shadow-sm">
              <div className="text-4xl">🛍️</div>
              <h4 className="mt-4 text-2xl font-black text-zinc-900">Aucun article dans cette catégorie</h4>
              <p className="mt-2 text-sm text-zinc-600">
                Change de filtre pour voir d’autres articles de ton dressing.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {displayedProducts.map((product) => (
                <ProductCard key={`${product.title}-${product.image}`} product={product} />
              ))}
            </div>
          )}

          {canLoadMore && (
            <div className="mt-8 text-center">
              <button
                onClick={() => setVisibleCount((count) => count + 6)}
                className="rounded-2xl bg-rose-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-200 transition hover:-translate-y-0.5"
              >
                Charger plus
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
