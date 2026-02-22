"use client";

import ReactLenis from "lenis/react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import { useBlogPosts } from "@/hooks/useBlogPosts";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import BlogCardTwo from '@/components/sections/blog/BlogCardTwo';

export default function BlogPage() {
    const { posts, isLoading } = useBlogPosts();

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
                        navItems={[
                            { name: "Home", id: "/" },
                            { name: "Products", id: "products" },
                            { name: "About", id: "about" },
                            { name: "Testimonials", id: "testimonials" },
                            { name: "FAQ", id: "faq" },
                        ]}
                        button={{ text: "Shop Now", href: "products" }}
                        brandName="Hookah Haven"
                        className="py-4"
                    />
                </div>

                    {isLoading ? (
                        <div className="w-content-width mx-auto py-20 text-center">
                            <p className="text-foreground">Loading posts...</p>
                        </div>
                    ) : (
                        <div id="blog" data-section="blog">
                            <BlogCardTwo
                                blogs={posts}
                                title="Latest Articles"
                                description="Insights and updates from our team"
                                animationType="slide-up"
                                textboxLayout="default"
                                useInvertedBackground={false}
                                carouselMode="buttons"
                            />
                        </div>
                    )}

                    <div id="footer" data-section="footer">
                        <FooterBaseCard
                            logoText="Hookah Haven"
                            columns={[
                                {
                                    title: "Shop",                                    items: [
                                        { label: "Hookahs", href: "products" },
                                        { label: "Tobacco", href: "products" },
                                        { label: "Charcoal", href: "products" },
                                        { label: "Accessories", href: "products" },
                                    ],
                                },
                                {
                                    title: "About Us",                                    items: [
                                        { label: "Our Story", href: "about" },
                                        { label: "Customer Reviews", href: "testimonials" },
                                    ],
                                },
                                {
                                    title: "Support",                                    items: [
                                        { label: "FAQ", href: "faq" },
                                        { label: "Contact", href: "contact" },
                                        { label: "Shipping & Returns", href: "#" },
                                    ],
                                },
                            ]}
                            copyrightText="© 2024 Hookah Haven. All rights reserved."
                            useInvertedBackground={false}
                        />
                    </div>
            </ReactLenis>
        </ThemeProvider>
    );
}
