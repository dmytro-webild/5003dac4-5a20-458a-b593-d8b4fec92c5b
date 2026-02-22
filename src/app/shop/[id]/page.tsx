"use client";

import { Suspense, use, useCallback } from "react";
import { useRouter } from "next/navigation";
import ReactLenis from "lenis/react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import ProductDetailCard from "@/components/ecommerce/productDetail/ProductDetailCard";
import ProductCart from "@/components/ecommerce/cart/ProductCart";
import { useProductDetail } from "@/hooks/useProductDetail";
import { useCart } from "@/hooks/useCart";
import { useCheckout } from "@/hooks/useCheckout";

interface ProductPageProps {
    params: Promise<{ id: string }>;
}

export default function ProductPage({ params }: ProductPageProps) {
    return (
        <Suspense fallback={null}>
            <ProductPageContent params={params} />
        </Suspense>
    );
}

function ProductPageContent({ params }: ProductPageProps) {
    const { id } = use(params);
    const router = useRouter();

    const {
        product,
        isLoading,
        images,
        meta,
        variants,
        quantityVariant,
        selectedQuantity,
        createCartItem,
    } = useProductDetail(id);

    const {
        items: cartItems,
        isOpen: cartOpen,
        setIsOpen: setCartOpen,
        addItem,
        updateQuantity,
        removeItem,
        total: cartTotal,
        getCheckoutItems,
    } = useCart();

    const { buyNow, checkout, isLoading: isCheckoutLoading } = useCheckout();

    const handleAddToCart = useCallback(() => {
        const item = createCartItem();
        if (item) {
            addItem(item);
        }
    }, [createCartItem, addItem]);

    const handleBuyNow = useCallback(() => {
        if (product) {
            buyNow(product, selectedQuantity);
        }
    }, [product, selectedQuantity, buyNow]);

    const handleCheckout = useCallback(async () => {
        if (cartItems.length === 0) return;

        const currentUrl = new URL(window.location.href);
        currentUrl.searchParams.set("success", "true");

        await checkout(getCheckoutItems(), { successUrl: currentUrl.toString() });
    }, [cartItems, checkout, getCheckoutItems]);

    if (isLoading) {
        return (
            <ThemeProvider
                defaultButtonVariant="hover-bubble"
                defaultTextAnimation="reveal-blur"
                borderRadius="soft"
                contentWidth="mediumLarge"
                sizing="largeSizeMediumTitles"
                background="none"
                cardStyle="layered-gradient"
                primaryButtonStyle="radial-glow"
                secondaryButtonStyle="solid"
                headingFontWeight="bold"
            >
                <ReactLenis root>
                    <div id="nav" data-section="nav">
                        <NavbarStyleCentered
                            navItems={[{name:"Home",id:"/"},{name:"Shop",id:"/shop"},{name:"Blog",id:"/blog"},{name:"About",id:"#about"},{name:"Testimonials",id:"#testimonials"},{name:"FAQ",id:"#faq"}]}
                            brandName="Hookah Haven"
                            className="py-4"
                            button={{ text: "Cart", onClick: () => setCartOpen(true) }}
                        />
                    </div>
                    <div id="loading-status" data-section="loading-status">
                        <main className="min-h-screen flex items-center justify-center pt-20">
                            <p className="text-foreground">Loading product...</p>
                        </main>
                    </div>
                    <div id="footer" data-section="footer">
                        <FooterBaseCard 
                            logoText="Hookah Haven"
                            columns={[{ title: "Shop", items: [{ label: "Hookahs", href: "/shop" }, { label: "Tobacco", href: "/shop" }, { label: "Charcoal", href: "/shop" }, { label: "Accessories", href: "/shop" }] }, { title: "About Us", items: [{ label: "Our Story", href: "#about" }, { label: "Customer Reviews", href: "#testimonials" }] }, { title: "Support", items: [{ label: "FAQ", href: "#faq" }, { label: "Contact", href: "#contact" }, { label: "Shipping & Returns", href: "#" }] }]} 
                            copyrightText="© 2024 Hookah Haven. All rights reserved."
                        />
                    </div>
                </ReactLenis>
            </ThemeProvider>
        );
    }

    if (!product) {
        return (
            <ThemeProvider
                defaultButtonVariant="hover-bubble"
                defaultTextAnimation="reveal-blur"
                borderRadius="soft"
                contentWidth="mediumLarge"
                sizing="largeSizeMediumTitles"
                background="none"
                cardStyle="layered-gradient"
                primaryButtonStyle="radial-glow"
                secondaryButtonStyle="solid"
                headingFontWeight="bold"
            >
                <ReactLenis root>
                    <div id="nav" data-section="nav">
                        <NavbarStyleCentered
                            navItems={[{name:"Home",id:"/"},{name:"Shop",id:"/shop"},{name:"Blog",id:"/blog"},{name:"About",id:"#about"},{name:"Testimonials",id:"#testimonials"},{name:"FAQ",id:"#faq"}]}
                            brandName="Hookah Haven"
                            className="py-4"
                            button={{ text: "Cart", onClick: () => setCartOpen(true) }}
                        />
                    </div>
                    <div id="product-not-found" data-section="product-not-found">
                        <main className="min-h-screen flex items-center justify-center pt-20">
                            <div className="text-center">
                                <p className="text-foreground mb-4">Product not found</p>
                                <button
                                    onClick={() => router.push("/shop")}
                                    className="primary-button px-6 py-2 rounded-theme text-primary-cta-text"
                                >
                                    Back to Shop
                                </button>
                            </div>
                        </main>
                    </div>
                    <div id="footer" data-section="footer">
                        <FooterBaseCard 
                            logoText="Hookah Haven"
                            columns={[{ title: "Shop", items: [{ label: "Hookahs", href: "/shop" }, { label: "Tobacco", href: "/shop" }, { label: "Charcoal", href: "/shop" }, { label: "Accessories", href: "/shop" }] }, { title: "About Us", items: [{ label: "Our Story", href: "#about" }, { label: "Customer Reviews", href: "#testimonials" }] }, { title: "Support", items: [{ label: "FAQ", href: "#faq" }, { label: "Contact", href: "#contact" }, { label: "Shipping & Returns", href: "#" }] }]} 
                            copyrightText="© 2024 Hookah Haven. All rights reserved."
                        />
                    </div>
                </ReactLenis>
            </ThemeProvider>
        );
    }

    return (
        <ThemeProvider
            defaultButtonVariant="hover-bubble"
            defaultTextAnimation="reveal-blur"
            borderRadius="soft"
            contentWidth="mediumLarge"
            sizing="largeSizeMediumTitles"
            background="none"
            cardStyle="layered-gradient"
            primaryButtonStyle="radial-glow"
            secondaryButtonStyle="solid"
            headingFontWeight="bold"
        >
            <ReactLenis root>
                <div id="nav" data-section="nav">
                    <NavbarStyleCentered
                        navItems={[{name:"Home",id:"/"},{name:"Shop",id:"/shop"},{name:"Blog",id:"/blog"},{name:"About",id:"#about"},{name:"Testimonials",id:"#testimonials"},{name:"FAQ",id:"#faq"}]}
                        brandName="Hookah Haven"
                        className="py-4"
                        button={{ text: "Cart", onClick: () => setCartOpen(true) }}
                    />
                </div>
                <div id="product-detail" data-section="product-detail">
                    <ProductDetailCard
                        layout="page"
                        name={product.name}
                        price={product.price}
                        salePrice={meta.salePrice}
                        rating={product.rating || 0}
                        description={product.description}
                        images={images}
                        variants={variants.length > 0 ? variants : undefined}
                        quantity={quantityVariant}
                        ribbon={meta.ribbon}
                        inventoryStatus={meta.inventoryStatus}
                        inventoryQuantity={meta.inventoryQuantity}
                        sku={meta.sku}
                        buttons={[
                            { text: "Add To Cart", onClick: handleAddToCart },
                            { text: "Buy Now", onClick: handleBuyNow },
                        ]}
                    />
                </div>
                <div id="product-cart" data-section="product-cart">
                    <ProductCart
                        isOpen={cartOpen}
                        onClose={() => setCartOpen(false)}
                        items={cartItems}
                        onQuantityChange={updateQuantity}
                        onRemove={removeItem}
                        total={`$${cartTotal}`}
                        buttons={[
                            {
                                text: isCheckoutLoading ? "Processing..." : "Check Out",                                onClick: handleCheckout,
                            },
                        ]}
                    />
                </div>
                <div id="footer" data-section="footer">
                    <FooterBaseCard 
                        logoText="Hookah Haven"
                        columns={[{ title: "Shop", items: [{ label: "Hookahs", href: "/shop" }, { label: "Tobacco", href: "/shop" }, { label: "Charcoal", href: "/shop" }, { label: "Accessories", href: "/shop" }] }, { title: "About Us", items: [{ label: "Our Story", href: "#about" }, { label: "Customer Reviews", href: "#testimonials" }] }, { title: "Support", items: [{ label: "FAQ", href: "#faq" }, { label: "Contact", href: "#contact" }, { label: "Shipping & Returns", href: "#" }] }]} 
                            copyrightText="© 2024 Hookah Haven. All rights reserved."
                        />
                    </div>
            </ReactLenis>
        </ThemeProvider>
    );
}