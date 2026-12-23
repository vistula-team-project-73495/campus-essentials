package com.campusessentials.mapper;

import com.campusessentials.dto.ProductRequest;
import com.campusessentials.dto.ProductResponse;
import com.campusessentials.entity.Product;
import org.springframework.stereotype.Component;

@Component
public class ProductMapper {
    public Product toEntity(ProductRequest request) {
        Product product = new Product();
        updateEntity(product, request);
        return product;
    }

    public void updateEntity(Product product, ProductRequest request) {
        product.setName(request.name().trim());
        product.setDescription(request.description());
        product.setPrice(request.price());
        product.setCategory(request.category());
        product.setImageUrl(request.imageUrl());
        product.setStockQuantity(request.stockQuantity());
    }

    public ProductResponse toResponse(Product product) {
        return new ProductResponse(product.getId(), product.getName(), product.getDescription(),
                product.getPrice(), product.getCategory(), product.getImageUrl(),
                product.getStockQuantity(), product.getCreatedAt(), product.getUpdatedAt());
    }
}
