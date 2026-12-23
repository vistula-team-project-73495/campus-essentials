package com.campusessentials.integration;

import com.campusessentials.dto.ProductResponse;
import com.campusessentials.service.ProductService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/v1")
public class PartnerProductController {
    private final PartnerProductService partnerService;
    private final ProductService productService;

    public PartnerProductController(PartnerProductService partnerService, ProductService productService) {
        this.partnerService = partnerService;
        this.productService = productService;
    }

    @GetMapping("/partner/products")
    public PartnerProductsResponse partnerProducts() {
        PartnerProductService.PartnerResult result = partnerService.getProducts();
        return new PartnerProductsResponse(result.products(), result.status());
    }

    @GetMapping("/partner/status")
    public PartnerStatus partnerStatus() {
        return partnerService.getProducts().status();
    }

    @GetMapping("/catalog")
    public CatalogResponse catalog() {
        List<CatalogProductDTO> products = new ArrayList<>();
        for (ProductResponse product : productService.findAll()) {
            products.add(new CatalogProductDTO("LOCAL-" + product.id(), product.name(), product.description(),
                    product.price(), product.category(), product.imageUrl(), product.stockQuantity(),
                    "LOCAL", "Campus Essentials"));
        }
        PartnerProductService.PartnerResult partner = partnerService.getProducts();
        for (PartnerProductDTO product : partner.products()) {
            products.add(new CatalogProductDTO("PARTNER-" + product.id(), product.name(), product.description(),
                    product.price(), product.category(), product.imageUrl(), product.stockQuantity(),
                    "PARTNER", "External supplier"));
        }
        return new CatalogResponse(products, partner.status().available(), partner.status().message());
    }

    public record PartnerProductsResponse(List<PartnerProductDTO> products, PartnerStatus status) {}
}
