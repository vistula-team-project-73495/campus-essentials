package com.campusessentials.config;

import com.campusessentials.entity.Product;
import com.campusessentials.repository.ProductRepository;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.math.BigDecimal;
import java.util.List;

@Configuration
public class SampleDataInitializer {
    @Bean
    ApplicationRunner seedProducts(ProductRepository repository) {
        return args -> {
            List<SeedProduct> products = List.of(
                    new SeedProduct("Campus Hardcover Notebook", "A durable A5 ruled notebook for lecture notes.", "Notebooks", "34.90", 42, "photo-1531346878377-a5be20888e57"),
                    new SeedProduct("Everyday Spiral Notebook", "A lightweight notebook with 160 smooth pages.", "Notebooks", "18.50", 65, "photo-1517842645767-c639042777db"),
                    new SeedProduct("Exam Revision Pad", "Perforated, college-ruled pages for revision sessions.", "Paper", "12.90", 80, "photo-1455390582262-044c4a277a5"),
                    new SeedProduct("Smooth-Flow Gel Pen Set", "Five quick-drying 0.5 mm pens in classic colours.", "Pens & Pencils", "16.90", 54, "photo-1583485088034-697b5bc54ccd"),
                    new SeedProduct("Mechanical Pencil 0.5 mm", "Comfort-grip mechanical pencil with replaceable lead.", "Pens & Pencils", "14.50", 37, "photo-1513475382585-d06e58bcb0e0"),
                    new SeedProduct("Pastel Highlighter Set", "Six soft-colour highlighters with chisel tips.", "Markers", "21.90", 29, "photo-1455390582262-044c4a277a5"),
                    new SeedProduct("Fine-Line Study Markers", "Four precise markers for diagrams and annotations.", "Markers", "19.90", 31, "photo-1516321318423-f06f85e504b3"),
                    new SeedProduct("Everyday Campus Backpack", "Water-resistant backpack with a padded laptop sleeve.", "Bags", "149.00", 18, "photo-1553062407-98eeb64c6a62"),
                    new SeedProduct("A4 Document Folder", "Expandable folder to keep coursework organised.", "Organisation", "24.90", 45, "photo-1506784983877-45594efa4cbe"),
                    new SeedProduct("Scientific Calculator", "A practical multi-function calculator for coursework.", "Calculators", "89.90", 15, "photo-1574607383476-f517f260d30b"),
                    new SeedProduct("Premium Copy Paper, 500 Sheets", "Bright A4 paper suitable for printing and notes.", "Paper", "29.90", 50, "photo-1455390582262-044c4a277a5"),
                    new SeedProduct("Minimal Desk Organiser", "A compact organiser for pens, clips and small tools.", "Desk Accessories", "39.90", 22, "photo-1498050108023-c5249f4df085"),
                    new SeedProduct("Sticky Notes Colour Pack", "Assorted repositionable notes for quick reminders.", "Organisation", "11.90", 70, "photo-1453738773917-9c3eff1db985"),
                    new SeedProduct("Academic Planner", "Undated weekly planner designed for a busy semester.", "Organisation", "44.90", 25, "photo-1506784983877-45594efa4cbe"),
                    new SeedProduct("Geometry Study Set", "Compass, ruler, protractor and set squares in a case.", "Study Tools", "27.90", 20, "photo-1509228468518-180dd4864904")
            );
            for (SeedProduct seed : products) {
                if (!repository.existsByNameIgnoreCase(seed.name())) {
                    Product product = new Product();
                    product.setName(seed.name());
                    product.setDescription(seed.description());
                    product.setCategory(seed.category());
                    product.setPrice(new BigDecimal(seed.price()));
                    product.setStockQuantity(seed.stock());
                    product.setImageUrl("https://images.unsplash.com/" + seed.imageId()
                            + "?auto=format&fit=crop&w=900&q=85");
                    repository.save(product);
                }
            }
        };
    }

    private record SeedProduct(String name, String description, String category,
                               String price, int stock, String imageId) {}
}
